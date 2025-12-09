import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { NicknamesController } from './nicknames/nicknames.controller';
import { NicknamesModule } from './nicknames/nicknames.module';

@Module({
  imports: [NicknamesModule],
  controllers: [AppController, NicknamesController],
  providers: [AppService],
})
export class AppModule {}
