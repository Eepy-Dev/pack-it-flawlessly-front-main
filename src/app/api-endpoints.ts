import { environment } from '../environments/environment';

export type ApiMode = 'aws' | 'local';
export const apiMode: ApiMode = environment.apiMode;
export const apiRoots = environment.api;
