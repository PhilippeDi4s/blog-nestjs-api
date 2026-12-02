import { forwardRef, Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { AdminUserController } from './admin-user.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Post } from 'src/post/entities/post.entity';
import { CommonModule } from 'src/commoun/common.module';
import { ActivityLogsModule } from 'src/activity-logs/activity-logs.module';
import { PostModule } from 'src/post/post.module';
import { ImagesModule } from 'src/images/images.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([User, Post]),
    CommonModule,
    ActivityLogsModule,
    forwardRef(() => PostModule),
    forwardRef(() => ImagesModule),
  ],
  providers: [UserService],
  controllers: [UserController, AdminUserController],
  exports: [UserService],
})
export class UserModule {}
