import { LanguageProvider } from "./i18n/LanguageContext";

// Shared by the browser entry (main.jsx) and the prerenderer (entry-server.jsx).
export function Providers({ children }) {
  return <LanguageProvider>{children}</LanguageProvider>;
}
