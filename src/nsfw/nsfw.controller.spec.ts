import { Test, TestingModule } from '@nestjs/testing';
import { NsfwController } from './nsfw.controller';
import { NsfwService } from './nsfw.service';

describe('NsfwController', () => {
  let controller: NsfwController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NsfwController],
      providers: [NsfwService],
    }).compile();

    controller = module.get<NsfwController>(NsfwController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
