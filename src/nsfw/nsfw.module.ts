import { Module } from '@nestjs/common';
import { NsfwService } from './nsfw.service';
import { NsfwController } from './nsfw.controller';

@Module({
  controllers: [NsfwController],
  providers: [NsfwService],
  exports : [NsfwService],
})
export class NsfwModule {}
