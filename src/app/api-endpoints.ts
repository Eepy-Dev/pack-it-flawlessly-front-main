import { environment } from '../environments/environment';

export type ApiMode = 'aws' | 'local';
export const apiMode: ApiMode = environment.apiMode;

declare global {
  interface Window {
    __PACKIT_RUNTIME_CONFIG__?: { apiGatewayBaseUrl?: string };
  }
}

const apiGatewayBaseUrl = window.__PACKIT_RUNTIME_CONFIG__?.apiGatewayBaseUrl?.replace(/\/+$/, '');
export const apiRoots = apiGatewayBaseUrl ? {
  packages: `${apiGatewayBaseUrl}${environment.api.packages}`,
  history: `${apiGatewayBaseUrl}${environment.api.history}`,
  documents: `${apiGatewayBaseUrl}${environment.api.documents}`,
  administrator: `${apiGatewayBaseUrl}${environment.api.administrator}`
} : environment.api;
