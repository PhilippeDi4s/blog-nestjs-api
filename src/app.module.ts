import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { PostModule } from './post/post.module';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UploadModule } from './upload/upload.module';
import { APP_FILTER, APP_GUARD } from '@nestjs/core';
import { AllExceptionsFilter } from './commoun/filters/all-exeptions.filter';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { ImagesModule } from './images/images.module';
import { ActivityLogsModule } from './activity-logs/activity-logs.module';
import { AppDataSource } from './data-source';

@Module({
  imports: [
    AuthModule,
    UserModule,
    PostModule,
    UploadModule,
    ImagesModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 60000,
          limit: 100,
          blockDuration: 5000,
        },
      ],
    }),
    TypeOrmModule.forRoot(AppDataSource.options),
    ActivityLogsModule,
  ],
  controllers: [],
  providers: [
    {
      provide: APP_FILTER,
      useClass: AllExceptionsFilter,
    },
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
