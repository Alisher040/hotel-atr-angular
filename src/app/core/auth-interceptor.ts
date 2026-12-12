import { HttpInterceptorFn } from '@angular/common/http';
import { AuthService } from './auth-service';
import { inject } from '@angular/core';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService)
  console.log(req.url)
  if (!authService.getToken() || !req.url.startsWith('http://localhost:3000/api/') || req.url === '/auth/login') {
    return next(req);
  }

  const requestClone = req.clone({
    setHeaders: {
      Authorization: 'Bearer ' + authService.getToken()
    }
  })
  return next(requestClone);
};
