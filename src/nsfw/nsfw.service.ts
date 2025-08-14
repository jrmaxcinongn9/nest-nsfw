import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { NsfwClient } from './nsfw.client';

@Injectable()
export class NsfwService {
  private nsfwClient: NsfwClient;

  constructor() {
    // เชื่อมต่อไปยัง gRPC server ที่ port 3000
    this.nsfwClient = new NsfwClient('localhost:3000');
  }
  async analyzeImage(imageBuffer: Buffer) {
    try {
      console.log(`Analyzing image with gRPC client - size: ${imageBuffer.length} bytes`);
      
      // ตรวจสอบขนาดไฟล์
      if (imageBuffer.length > 10 * 1024 * 1024) { // 10MB limit
        throw new Error('Image file too large (max 10MB)');
      }
      
      // เรียก gRPC service
      const result = await this.nsfwClient.checkNSFW(imageBuffer);
      
      console.log('gRPC server response:', result);

      return {
        nsfw_score: result.nsfw_score,
        is_nsfw: result.is_nsfw,
        source: 'grpc_server'
      };
    } catch (error) {
      console.error('Error calling gRPC server:', error.message);
      console.error('Error code:', error.code);
      console.error('Error details:', error.details);
      
      if (error.code === 14) { // UNAVAILABLE
        throw new HttpException(
          'gRPC server (port 3000) is not available. Please check if the Python server is running.',
          HttpStatus.SERVICE_UNAVAILABLE
        );
      }
      
      if (error.code === 13) { // INTERNAL - parsing error
        throw new HttpException(
          'gRPC response parsing error. Please check Python server implementation.',
          HttpStatus.INTERNAL_SERVER_ERROR
        );
      }
      
      throw new HttpException(
        `Failed to analyze image: ${error.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }
}