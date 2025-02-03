import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
//import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  //app.useGlobalPipes(new ValidationPipe());
  let port: string = process.env.API_PORT ?? '3000';
  Logger.log("Running on port: " + port);
  await app.listen(port);
}
bootstrap();
