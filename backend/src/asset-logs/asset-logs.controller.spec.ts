import { Test, TestingModule } from '@nestjs/testing';
import { AssetLogsController } from './asset-logs.controller';

describe('AssetLogsController', () => {
  let controller: AssetLogsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AssetLogsController],
    }).compile();

    controller = module.get<AssetLogsController>(AssetLogsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
