import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';

import { environment } from '../../environments/environment';
import { Lesson } from './course';

/** Lessons are shown inside their course, so a link to a lesson alone opens it there. */
export const lessonRedirectGuard: CanActivateFn = (route) => {
  const http = inject(HttpClient);
  const router = inject(Router);

  return http.get<Lesson>(`${environment.apiUrl}/videos/${encodeURIComponent(route.params['id'])}`).pipe(
    map((lesson) => router.createUrlTree(['/courses', lesson.course_id], { queryParams: { lesson: lesson.id } })),
    catchError(() => of(router.createUrlTree(['/courses'])))
  );
};
