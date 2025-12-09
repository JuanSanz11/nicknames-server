FRONT

npx create-next-app nickname-form
cd nickname-form

// pages/index.tsx
import { useState } from 'react';

export default function Home() {
  const [nickname, setNickname] = useState('');

  const handleSubmit = () => {
    alert(`Tu nickname es: ${nickname}`);
  };

  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Ingresa tu nickname</h1>
      <input
        type="text"
        placeholder="Tu nickname"
        value={nickname}
        onChange={(e) => setNickname(e.target.value)}
        style={{ padding: '0.5rem', marginRight: '1rem' }}
      />
      <button onClick={handleSubmit} style={{ padding: '0.5rem 1rem' }}>
        Enviar
      </button>
    </main>
  );
}


npm run dev




BACK

npm i -g @nestjs/cli
nest new nickname-server
cd nickname-server
nest generate module nicknames
nest generate controller nicknames
nest generate service nicknames


Edite src/nicknames/nicknames.module.ts

import { Module } from '@nestjs/common';
import { NicknamesController } from './nicknames.controller';

@Module({
  controllers: [NicknamesController],
})
export class NicknamesModule {}




src/app.module.ts
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { NicknamesModule } from './nicknames/nicknames.module'; // ← novo

@Module({
  imports: [NicknamesModule], // ← aqui
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}


nicknames.controller.ts
import { Controller, Get } from '@nestjs/common';

@Controller('nicknames')
export class NicknamesController {
  @Get()
  getNicknames() {
    return { nicknames: ['Juanito', 'ElCrack', 'SuperDev'] };
  }
}




DOCKER

docker-compose.yml

version: '3.8'services:
  db:
    image: postgres
    restart: always
    environment:
      POSTGRES_DB: nicknamedb
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    ports:
      - "5432:5432"
    volumes:

DATABASE_URL=postgresql://postgres:senha@localhost:5432/nickname_db

docker-compose up -d


npm install @nestjs/typeorm typeorm pg


Edita src/app.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Nickname } from './nicknames/nickname.entity';
import { NicknamesModule } from './nicknames/nicknames.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'nicknamedb',
      entities: [Nickname],
      synchronize: true, // solo para desarrollo
    }),
    NicknamesModule,
  ],
})
export class AppModule {}



Crea src/nicknames/nickname.entity.ts
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Nickname {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;
}


npm install --save-dev @types/dotenv
npm install --save-dev @types/dotenv
npm install pg
npm install --save-dev drizzle-kit
npx drizzle-kit generate
npx drizzle-kit push
npx drizzle-kit studio