import { inject } from '@angular/core';
import { CanActivateChildFn, Router } from '@angular/router';

import { AuthService } from './auth.service';

export const adminGuard: CanActivateChildFn = (_route, state) =>
  inject(AuthService).token
    ? true
    : inject(Router).createUrlTree(['/admin/login'], { queryParams: { returnUrl: state.url } });
