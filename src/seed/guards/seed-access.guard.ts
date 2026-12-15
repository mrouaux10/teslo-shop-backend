import { ExecutionContext, ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AuthGuard } from '@nestjs/passport';

import { ValidRoles } from '../../auth/interfaces';

@Injectable()
export class SeedAccessGuard extends AuthGuard('jwt') {

  constructor(
    private readonly configService: ConfigService,
  ) {
    super();
  }

  // En desarrollo queda abierto para poder cargar una base vacía.
  // En cualquier otro STAGE solo lo puede ejecutar un admin.
  canActivate( context: ExecutionContext ) {
    if ( this.configService.get('STAGE') === 'dev' ) return true;

    return super.canActivate( context );
  }

  handleRequest( error: any, user: any ) {
    if ( error || !user ) throw error || new UnauthorizedException();

    if ( !user.roles.includes( ValidRoles.admin ) )
      throw new ForbiddenException('Only an admin can run the seed');

    return user;
  }
}
