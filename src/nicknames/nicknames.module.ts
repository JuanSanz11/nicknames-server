import { Module } from '@nestjs/common';
import { NicknamesController } from './nicknames.controller';

@Module({
  controllers: [NicknamesController],
})
export class NicknamesModule {}
