import { PackItEnvironment } from './environment.model';

export const environment: PackItEnvironment = {
  apiMode: 'aws',
  api: {
    packages: '/packages/api/v1',
    history: '/history/api/v1',
    documents: '/documents/api/v1',
    administrator: '/administrator/api/v1'
  },
  cognito: {
    userPoolId: 'us-east-1_MsSzUdhkw',
    userPoolClientId: '2pqqikpkv1981km4fq8p0h5km8',
    domain: 'us-east-1msszudhkw.auth.us-east-1.amazoncognito.com',
    region: 'us-east-1'
  }
};
