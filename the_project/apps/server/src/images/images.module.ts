import { Module } from '@nestjs/common';
import { ImagesService } from './images.service';
import { ImagesController } from './images.controller';
import { HttpClientModule } from '@nestjs/http-client';

@Module({
  imports: [
    HttpClientModule.register({
      baseUrl: 'https://picsum.photos/1200',
    }),
  ],
  providers: [ImagesService],
  controllers: [ImagesController],
})
export class ImagesModule {}
