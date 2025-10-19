/// <reference types="vite/client" />

interface ImportMetaEnv extends Readonly<Record<string, string>> {
  readonly VITE_API_URL: string;
  readonly VITE_REDIRECT_URI: string;
  readonly VITE_CLIENT_ID: string;
  readonly VITE_AUTHORITY: string;
  readonly VITE_BACKACCESSUSER: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
