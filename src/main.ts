import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { Amplify } from 'aws-amplify';
import { environment } from './environments/environment';

if (environment.apiMode === 'aws' && environment.cognito) {
  const callbackUrl = `${window.location.origin}/`;
  Amplify.configure({
    Auth: {
      Cognito: {
        userPoolId: environment.cognito.userPoolId,
        userPoolClientId: environment.cognito.userPoolClientId,
        loginWith: {
          oauth: {
            domain: environment.cognito.domain,
            scopes: ['openid', 'email'],
            redirectSignIn: [callbackUrl, 'http://localhost:4200/'],
            redirectSignOut: [callbackUrl, 'http://localhost:4200/'],
            responseType: 'code'
          }
        }
      }
    }
  });
}

bootstrapApplication(App, appConfig)
  .catch(err => console.error(err));
