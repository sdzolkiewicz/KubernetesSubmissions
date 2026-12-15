import { Injectable } from '@nestjs/common';
import { HttpClient } from '@nestjs/http-client';
import { createReadStream, createWriteStream } from 'fs';
import { rename, stat } from 'fs/promises';
import { join } from 'path';

import { Readable } from 'stream';
import { pipeline } from 'stream/promises';

@Injectable()
export class ImagesService {
  private readonly dir = process.env.IMAGE_DIR ?? join(process.cwd(), 'files');
  private readonly imagePath = join(this.dir, 'image.jpg');
  private readonly tmpImagePath = join(this.dir, 'image.tmp.jpg');
  private readonly cacheAge = Number(process.env.CACHE_TTL) ?? 10 * 60 * 1000;
  private downloadPromise: Promise<void> | null = null;

  constructor(private readonly http: HttpClient) {}

  refresh(): Promise<void> {
    this.downloadPromise ??= this.download().finally(() => {
      this.downloadPromise = null;
    });
    return this.downloadPromise;
  }

  async download() {
    const { data } = await this.http.get<Readable>('/1200', {
      responseType: 'stream',
      redirect: 'follow',
    });
    await pipeline(data, createWriteStream(this.tmpImagePath));
    await rename(this.tmpImagePath, this.imagePath);
  }

  async getImage(): Promise<Readable> {
    const age = await this.getAge();

    if (age === null) {
      await this.refresh();
    } else if (age > this.cacheAge) {
      this.refresh().catch((err) =>
        console.error('background image refresh failed', err),
      );
    }
    return createReadStream(this.imagePath);
  }
  async getAge() {
    try {
      const { mtimeMs } = await stat(this.imagePath);
      return Date.now() - mtimeMs;
    } catch {
      return null;
    }
  }
}
