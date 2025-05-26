import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppService {
  constructor(@Inject(ConfigService) private configService: ConfigService) {}

  getHello(): string {
    return 'Hello World!';
  }
  testEnv(): string {
    let port: number = this.configService.get('DOCUMENTOR_API_PORT', 0);
    let secret: string = this.configService.get(
      'DOCUMENTOR_API_SECRET',
      'undefined',
    );
    return port.toString() + ', ' + secret;
  }
}
