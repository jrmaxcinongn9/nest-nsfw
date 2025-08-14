import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { NsfwModule } from './nsfw/nsfw.module';

@Module({
  imports: [NsfwModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
