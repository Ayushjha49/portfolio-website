// Tells VS Code which environment variables exist (the values live in .env).
interface ImportMetaEnv {
  readonly PUBLIC_WEB3FORMS_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
