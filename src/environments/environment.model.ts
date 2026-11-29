export interface PackItEnvironment {
  apiMode: 'local' | 'aws';
  api: {
    packages: string;
    history: string;
    documents: string;
    administrator: string;
  };
  cognito: null | {
    userPoolId: string;
    userPoolClientId: string;
    domain: string;
    region: string;
  };
}
