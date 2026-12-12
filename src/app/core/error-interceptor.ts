import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './auth-service';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { MessageService, ToastMessage } from './message-service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const messageService = inject(MessageService)

  return next(req).pipe(
    catchError(error => {
      console.log(error, error.status)
      console.log(error instanceof HttpErrorResponse, error.status === 401,
        req.url.startsWith('http://localhost:3000/api'),  req.url !== '/admin/login',  auth.getToken())
      if (error instanceof HttpErrorResponse && error.status === 401 &&
        req.url.startsWith('http://localhost:3000/api') && req.url !== '/admin/login' && auth.getToken()) {
        const message: ToastMessage = {
          title: String(error.status),
          text: error.error.message,
          type: 'error'
        }
        messageService.show(message, 5000)
        router.navigateByUrl('/admin-layout/login')
      }
      return throwError(() => error);
    })
  );

};
