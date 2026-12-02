import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  forwardRef,
  Inject,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { Images } from './entities/image.entity';
import { EntityManager, In, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/user/entities/user.entity';
import { IMAGE_STORAGE_PROVIDER } from 'src/storage/image-storage.interface';
import type { ImageStorageProvider } from 'src/storage/image-storage.interface';
import { JwtPayload } from 'src/auth/types/jwt-payload.type';
import { UserRole } from 'src/user/enum/user-role.enum';
import { ActivityLogsService } from 'src/activity-logs/activity-logs.service';
import { ActionType } from 'src/activity-logs/enums/action-type.enum';
import { EntityType } from 'src/activity-logs/enums/entity-type.enum';
import { FiltersImagetDto } from './dto/filters-image.dto';
import { UserService } from 'src/user/user.service';
import { ConfirmAdminActionDto } from 'src/commoun/dto/confirm-admin-action.dto';
import { PostService } from 'src/post/post.service';
import { Post } from 'src/post/entities/post.entity';
import { PaginationDto } from 'src/commoun/dto/pagination.dto';
import {
  ImageLogSnapshot,
  toImageLogSnapshot,
} from './types/image-log-snapshot';

@Injectable()
export class ImagesService {
  private readonly logger = new Logger(ImagesService.name);

  constructor(
    @Inject(IMAGE_STORAGE_PROVIDER)
    private readonly storageProvider: ImageStorageProvider,

    @InjectRepository(Images)
    private readonly imagesRepository: Repository<Images>,

    @Inject(forwardRef(() => PostService))
    private readonly postService: PostService,

    private readonly logService: ActivityLogsService,
    @Inject(forwardRef(() => UserService))
    private readonly userService: UserService,
  ) {}

  async findMany(filters: FiltersImagetDto) {
    const {
      id,
      url,
      userId,
      userEmail,
      userName,
      startDate,
      endDate,
      limit = 5,
      page = 1,
    } = filters;

    const query = this.imagesRepository
      .createQueryBuilder('image')
      .withDeleted()
      .leftJoin('image.uploadedBy', 'user')
      .addSelect(['user.id', 'user.name', 'user.email'])
      .andWhere('image.deletedAt IS NULL');

    if (id) query.andWhere('image.id = :id', { id });

    if (url) query.andWhere('image.url = :url', { url });

    if (startDate && endDate) {
      query.andWhere('image.createdAt BETWEEN :startDate AND :endDate', {
        startDate,
        endDate,
      });
    } else if (startDate) {
      query.andWhere('image.createdAt >= :startDate', { startDate });
    } else if (endDate) {
      query.andWhere('image.createdAt <= :endDate', { endDate });
    }

    if (userId) {
      query.andWhere('user.id = :userId', { userId });
    } else {
      if (userName) {
        query.andWhere('unaccent(user.name) ILIKE  unaccent(:userName)', {
          userName: `%${userName}%`,
        });
      }
      if (userEmail) {
        query.andWhere('user.email ILIKE  :userEmail', {
          userEmail: `%${userEmail}%`,
        });
      }
    }

    const [images, count] = await query
      .orderBy('image.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return {
      data: images,
      total: count,
      page,
      limit,
    };
  }

  async findAllOwned(author: JwtPayload, filters: PaginationDto) {
    const { page = 1, limit = 5 } = filters;

    const [images, count] = await this.imagesRepository
      .createQueryBuilder('image')
      .withDeleted()
      .leftJoinAndSelect('image.uploadedBy', 'uploadedBy')
      .where('uploadedBy.id = :userId', { userId: author.sub })
      .andWhere('image.deletedAt IS NULL')
      .orderBy('image.createdAt', 'DESC')
      .addOrderBy('image.id', 'DESC')
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return { data: images, total: count, page, limit };
  }

  async findOne(imageData: Partial<Images>) {
    const image = await this.imagesRepository
      .createQueryBuilder('image')
      .withDeleted()
      .leftJoinAndSelect('image.uploadedBy', 'uploadedBy')
      .where(imageData)
      .andWhere('image.deletedAt IS NULL')
      .getOne();

    return image;
  }

  async findOneOrFail(imageData: Partial<Images>) {
    const image = await this.findOne(imageData);

    if (!image) {
      throw new NotFoundException('Imagem não encontrada');
    }

    return image;
  }

  async saveImageUrl(
    userId: string,
    publicId: string,
    publicUrl: string,
    folder: string,
  ) {
    const url = this.imagesRepository.create({
      url: publicUrl,
      folder,
      publicId,
      uploadedBy: {
        id: userId,
      },
    });

    const savedUrl = await this.imagesRepository
      .save(url)
      .catch((err: unknown) => {
        if (err instanceof Error) {
          this.logger.error(
            'Erro ao salvar a imagem no Banco de dados',
            err.stack,
          );
        }
        throw new BadRequestException('Erro ao criar o post');
      });

    return savedUrl;
  }

  async removeAllByUploader(
    userId: string,
    manager: EntityManager,
  ): Promise<string[]> {
    const images = await manager
      .getRepository(Images)
      .createQueryBuilder('image')
      .withDeleted()
      .leftJoin('image.uploadedBy', 'uploader')
      .where('uploader.id = :userId', { userId })
      .getMany();

    if (images.length === 0) return [];

    const ids = images.map((image) => image.id);
    const publicIds = images.map((image) => image.publicId);

    await manager
      .createQueryBuilder()
      .update(Post)
      .set({ coverImage: null })
      .where('"coverImageId" IN (:...ids)', { ids })
      .execute();

    await manager.delete(Images, { id: In(ids) });

    return publicIds;
  }

  async deleteFromStorage(publicIds: string[]): Promise<void> {
    for (const publicId of publicIds) {
      try {
        await this.storageProvider.delete(publicId);
      } catch (error) {
        this.logger.error(
          `Failed to delete image ${publicId} from storage`,
          error instanceof Error ? error.stack : undefined,
        );
      }
    }
  }

  async selfRemove(user: JwtPayload, targetId: string) {
    const deletedImage = await this.executeRemove(user, targetId);
    return deletedImage;
  }

  async removeByAdmin(
    admin: JwtPayload,
    targetId: string,
    dto: ConfirmAdminActionDto,
  ) {
    if (admin.role !== UserRole.ADMIN) {
      throw new ForbiddenException(
        'Apenas administradores podem realizar essa ação',
      );
    }
    await this.userService.assertPasswordMatchesByUserId(
      admin.sub,
      dto.password,
    );
    const deletedImage = await this.executeRemove(admin, targetId, {
      isAdminAction: true,
      reason: dto.reason,
    });
    return deletedImage;
  }

  private async executeRemove(
    user: JwtPayload,
    targetId: string,
    options: { isAdminAction?: boolean; reason?: string | null } = {},
  ) {
    const imageToDelete = await this.findOneOrFail({ id: targetId });
    const uploader = imageToDelete.uploadedBy;

    const isImageOwner = user.sub === uploader?.id;

    if (!isImageOwner && user.role !== UserRole.ADMIN) {
      throw new ForbiddenException(
        'Você não tem permissão para excluir esta imagem',
      );
    }

    const affectedPostIds = await this.postService.findIdsByCoverImageId(
      imageToDelete.id,
    );
    const isInUse = affectedPostIds.length > 0;

    if (isInUse && !options.isAdminAction) {
      throw new ConflictException('Imagem em uso, não é possível excluir');
    }

    if (isInUse) {
      await this.postService.clearCoverImage(affectedPostIds);
    }

    const deletedImage = await this.imagesRepository.remove(imageToDelete);

    await this.logService.create<ActionType.DELETED, ImageLogSnapshot>({
      user: { id: user.sub } as User,
      action: ActionType.DELETED,
      entityId: deletedImage.id,
      affectedUserId: uploader?.id ?? null,
      entityType: EntityType.IMAGE,
      metadata: {
        isAdminAction: options.isAdminAction ?? false,
        deleted: toImageLogSnapshot(deletedImage),
      },
      reason: options.reason ?? null,
    });

    await this.storageProvider.delete(deletedImage.publicId);

    return deletedImage;
  }
}
