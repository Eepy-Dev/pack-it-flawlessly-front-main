import { HttpInterceptorFn } from '@angular/common/http';
import { fetchAuthSession } from 'aws-amplify/auth';
import { from, switchMap } from 'rxjs';
import { apiMode } from './api-endpoints';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  if (apiMode === 'local') return next(req);
  return from(fetchAuthSession()).pipe(switchMap(session => {
    const token = session.tokens?.accessToken?.toString();
    return next(token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req);
  }));
};
