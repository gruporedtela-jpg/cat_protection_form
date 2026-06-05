/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_WHATSAPP_PHONE_ID?: string;
  readonly VITE_WHATSAPP_ACCESS_TOKEN?: string;
  readonly VITE_WHATSAPP_RECIPIENT?: string;
  readonly VITE_WEBHOOK_URL?: string;
  readonly VITE_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
