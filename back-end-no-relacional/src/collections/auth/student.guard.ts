
import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { getAccessTokenPayload } from './access-token.js';

export interface StudentRequest {
  estudianteCorreo: string;
}

@Injectable()
export class StudentGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const { rol, correo } = getAccessTokenPayload(context);

    if (rol !== 'estudiante') {
      throw new ForbiddenException(
        'Se requieren permisos de estudiante.',
      );
    }

    const request = context.switchToHttp().getRequest<StudentRequest>();
    request.estudianteCorreo = correo;

    return true;
  }
}
