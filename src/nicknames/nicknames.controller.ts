import { Controller, Get, Post, Body } from '@nestjs/common';
import { db } from 'src/db/client';
import { nicknames } from 'src/db/schema';

@Controller('nicknames')
export class NicknamesController {

  @Get()
  async getNicknames() {
    const all = await db.select().from(nicknames);
    return { nicknames: all};
  }

  @Post()
  async addNickname(@Body('nickname') nickname: string) {
    const inserted =  await db
      .insert(nicknames)
      .values({ nicknames: nickname })
      .returning();

    return { success: true, nicknames: [inserted[0]] };
  }
}
