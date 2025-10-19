import { LogLevel } from "@azure/msal-browser";

export const msalConfig = {
  auth: {
    clientId: import.meta.env.VITE_CLIENT_ID as string,
    authority: import.meta.env.VITE_AUTHORITY as string,
    redirectUri: import.meta.env.VITE_REDIRECT_URI as string,
  },
  cache: {
    cacheLocation: "localStorage",
    storeAuthStateInCookie: true,
  },
  system: {
    loggerOptions: {
      loggerCallback: (level: LogLevel, message: string, containsPii: boolean) => {
        if (containsPii) return;
        switch (level) {
          case LogLevel.Error: console.error(message); break;
          case LogLevel.Info: console.info(message); break;
          case LogLevel.Verbose: console.debug(message); break;
          case LogLevel.Warning: console.warn(message); break;
        }
      },
    },
  },
};

export const scopes = {
  login: ["User.Read", "openid", "profile"],
  powerBi: ["https://analysis.windows.net/powerbi/api/.default"],
  graphApi: ["Mail.Read", "Calendars.Read"],
  BackAccessAsUser: [import.meta.env.VITE_BACKACCESSUSER as string],
};
