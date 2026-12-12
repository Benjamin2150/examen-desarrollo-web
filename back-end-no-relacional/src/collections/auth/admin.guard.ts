
import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { getAccessTokenPayload } from './access-token.js';

@Injectable()
export class AdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const { rol } = getAccessTokenPayload(context);

    if (rol !== 'administrador') {
      throw new ForbiddenException(
        'Se requieren permisos de administrador.',
      );
    }

    return true;
  }
}
