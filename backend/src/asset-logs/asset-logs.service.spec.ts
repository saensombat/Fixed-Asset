import { Test, TestingModule } from '@nestjs/testing';
import { AssetLogsService } from './asset-logs.service';

describe('AssetLogsService', () => {
  let service: AssetLogsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AssetLogsService],
    }).compile();

    service = module.get<AssetLogsService>(AssetLogsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
