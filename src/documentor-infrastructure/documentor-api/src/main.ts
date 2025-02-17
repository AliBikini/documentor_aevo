import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
//import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });

  const configService = app.get<ConfigService>(ConfigService);
  
  //app.useGlobalPipes(new ValidationPipe());
  let port: number = configService.get('DOCUMENTOR_API_PORT', 0);
  Logger.log("Running on port: " + port);
  await app.listen(port);
}
bootstrap();
