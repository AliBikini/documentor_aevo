import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppService {
  constructor(private configService: ConfigService)
  {}

  getHello(): string {
    return 'Hello World!';
  }
  testEnv(): string {
    let port: string = process.env.API_PORT || 'notfound';
    return port;
  }
}
