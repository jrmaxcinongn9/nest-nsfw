import { Test, TestingModule } from '@nestjs/testing';
import { NsfwService } from './nsfw.service';

describe('NsfwService', () => {
  let service: NsfwService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [NsfwService],
    }).compile();

    service = module.get<NsfwService>(NsfwService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
