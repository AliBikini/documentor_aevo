import {
    CanActivate,
    ExecutionContext,
    Injectable,
    Logger,
    UnauthorizedException
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

@Injectable()
export class AuthGuardIsValidLogin implements CanActivate 
{
    private readonly logger = new Logger(AuthGuardIsValidLogin.name);

    constructor(private jwtService: JwtService, private configService: ConfigService) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();
        const token = this.extractTokenFromHeader(request);
        if (!token) {
            Logger.log("No token found")
            throw new UnauthorizedException('No bearer token found in header');
        }
        try {
            Logger.log("secret: " + this.configService.get("DOCUMENTOR_API_SECRET", 'undefined'));

            const payload = await this.jwtService.verifyAsync(token, {
                secret: this.configService.get("DOCUMENTOR_API_SECRET", 'undefined')
            });
            this.logger.log('payload', payload);
            // 💡 We're assigning the payload to the request object here
            // so that we can access it in our route handlers
            request['id'] = payload.id;
            request['role'] = payload.role;
        } catch {
            Logger.log("Invalid token")
            throw new UnauthorizedException('Token invalid');
        }
        return true;
    }

    private extractTokenFromHeader(request: Request): string | undefined {
        const [type, token] = request.headers.authorization?.split(' ') ?? [];
        return type === 'Bearer' ? token : undefined;
    }
}