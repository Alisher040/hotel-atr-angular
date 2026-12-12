import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { AuthService } from './auth-service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const userInfo = authService.userInfo()
  if (userInfo?.user?.role === 'admin') {
    return true;
  }
  return false;
};
