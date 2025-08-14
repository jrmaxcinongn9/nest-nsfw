import { Controller, Post, UploadedFile, UseInterceptors, BadRequestException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { NsfwService } from './nsfw.service';

@Controller('nsfw')
export class NsfwController {
  constructor(private readonly nsfwService: NsfwService) {}
  @Post('check')
  @UseInterceptors(FileInterceptor('image'))
  async checkNSFW(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('Image file is required');
    }

    // ตรวจสอบประเภทไฟล์
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.mimetype)) {
      throw new BadRequestException('Only image files are allowed (JPEG, PNG, GIF, WebP)');
    }

    console.log('Received file:', {
      filename: file.originalname,
      size: file.size,
      mimetype: file.mimetype
    });

    const result = await this.nsfwService.analyzeImage(file.buffer);
    
    return {
      nsfw_score: result.nsfw_score,
      is_nsfw: result.is_nsfw,
      nsfw_percentage: `${(result.nsfw_score * 100).toFixed(2)}%`,
      file_info: {
        size: file.size,
        type: file.mimetype,
        filename: file.originalname || 'unknown'
      },
      source: result.source,
      timestamp: new Date().toISOString()
    };
  }
}
