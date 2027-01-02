import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { EMPTY, catchError, throwError } from 'rxjs';

import { STUDENT_API, StudentService } from '../students/student.service';
import { API_URL, AuthService } from './auth.service';

/**
 * Sends the right token to our API only: the student's under /student, the admin's elsewhere.
 * Returns to the matching login page when it is rejected.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const isLogin = [`${API_URL}/login`, `${STUDENT_API}/login`, `${STUDENT_API}/register`].includes(req.url);
  if (!req.url.startsWith(`${API_URL}/`) || isLogin) {
    return next(req);
  }

  const forStudent = req.url.startsWith(`${STUDENT_API}/`);
  const auth = forStudent ? inject(StudentService) : inject(AuthService);
  const router = inject(Router);
  const token = auth.token;
  const authorized = token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;

  return next(authorized).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status !== 401) {
        return throwError(() => err);
      }
      auth.clearSession();
      router.navigate([forStudent ? '/account' : '/admin/login']);
      return EMPTY;
    })
  );
};
