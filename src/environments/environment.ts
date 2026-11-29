import { PackItEnvironment } from './environment.model';

export const environment: PackItEnvironment = {
  apiMode: 'local',
  api: {
    packages: 'http://localhost:8080/api/v1',
    history: 'http://localhost:8082/api/v1',
    documents: 'http://localhost:8083/api/v1',
    administrator: 'http://localhost:8084/api/v1'
  },
  cognito: null
};
