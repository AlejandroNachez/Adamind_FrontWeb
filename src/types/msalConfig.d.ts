declare module "../config/msalConfig" {
    import { LogLevel } from "@azure/msal-browser";
  
    export const msalConfig: {
      auth: {
        clientId: string;
        authority: string;
        redirectUri: string;
      };
      cache: {
        cacheLocation: "localStorage" | "sessionStorage";
        storeAuthStateInCookie: boolean;
      };
      system: {
        loggerOptions: {
          loggerCallback: (level: LogLevel, message: string, containsPii: boolean) => void;
        };
      };
    };
  
    export const scopes: {
      login: string[];
      powerBi: string[];
      graphApi: string[];
      BackAccessAsUser: string[];
    };
  }
  