import type { HttpResponse } from '@nestjs/http-client';
import { ImagesService } from './images.service';
import { Controller, Get, Header, StreamableFile } from '@nestjs/common';

@Controller('images')
export class ImagesController {
  constructor(private readonly imagesService: ImagesService) {}
  @Get()
  async getImage() {
    return new StreamableFile(await this.imagesService.getImage());
  }
}
