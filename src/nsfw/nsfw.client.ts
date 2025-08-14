import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';
import { join } from 'path';

// ใช้ path ที่ชี้ไปที่ไฟล์ต้นฉบับใน src
const PROTO_PATH = join(process.cwd(), 'src', 'nsfw', 'proto', 'nsfw.proto');

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});

const protoDescriptor = grpc.loadPackageDefinition(packageDefinition) as any;
const nsfwPackage = protoDescriptor.nsfw;

export class NsfwClient {
  private client: any;

  constructor(address: string) {
    this.client = new nsfwPackage.NSFWService(address, grpc.credentials.createInsecure());
  }

  checkNSFW(imageBuffer: Buffer): Promise<{ nsfw_score: number; is_nsfw: boolean }> {
    return new Promise((resolve, reject) => {
      try {
        console.log('Sending image buffer size:', imageBuffer.length);
        
        // ใช้ ImageRequest ตาม protobuf ใหม่
        this.client.CheckNSFW({ image_data: imageBuffer }, (err: any, response: any) => {
          if (err) {
            console.error('gRPC error:', err);
            return reject(err);
          }
          
          console.log('Raw gRPC response:', response);
          
          // ตรวจสอบและแปลงประเภทข้อมูล (รองรับ float)
          const result = {
            nsfw_score: Number(response.nsfw_score) || 0,
            is_nsfw: Boolean(response.is_nsfw) || false
          };
          
          console.log('Parsed result:', result);
          resolve(result);
        });
      } catch (error) {
        console.error('Error in checkNSFW:', error);
        reject(error);
      }
    });
  }
}