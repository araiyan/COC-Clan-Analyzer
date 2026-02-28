/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_WORKER_URL: string;
  readonly VITE_DEFAULT_CLAN_TAG?: string;
  readonly VITE_CLASH_API_TOKEN: string; // For direct API testing only
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
