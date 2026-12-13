import { Suspense, lazy, useEffect, useState } from "react";
import { BrowserRouter, useRoutes } from "react-router";
import { CookieBannerErrorBoundary } from "./components/CookieBannerErrorBoundary";
import { routes } from "./routes";

const CookieBanner = lazy(() =>
  import("./components/CookieBanner").catch((error) => {
    console.warn("Failed to load CookieBanner:", error);
    return {
      default: () => null,
    };
  }),
);

function AppRoutes() {
  return useRoutes(routes);
}

export function App() {
  // The cookie banner depends on localStorage, so it is only mounted in the browser after hydration.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
      {mounted && (
        <CookieBannerErrorBoundary>
          <Suspense fallback={null}>
            <CookieBanner />
          </Suspense>
        </CookieBannerErrorBoundary>
      )}
    </>
  );
}
