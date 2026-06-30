import { Navigate, createFileRoute, useLocation } from "@tanstack/react-router";
import { BrowserRouter, MemoryRouter } from "react-router-dom";
import LuhApp from "@/luh/App";

const LUH_APP_BASE = "/luh-style/app";
const LUH_PUBLIC_BASE = "/luh-style";

export const Route = createFileRoute("/luh-style/$")({
  component: LuhStyleCatchAll,
});

function LuhStyleCatchAll() {
  const location = useLocation();
  const isClient = typeof window !== "undefined";

  if (!location.pathname.startsWith(LUH_APP_BASE)) {
    const legacyPath = location.pathname
      .replace(new RegExp(`^${LUH_PUBLIC_BASE}/?`), "")
      .replace(/^\/+/, "");

    return (
      <Navigate
        to="/luh-style/$"
        params={{ _splat: legacyPath ? `app/${legacyPath}` : "app" }}
        replace
      />
    );
  }

  if (!isClient) {
    return (
      <MemoryRouter
        basename={LUH_APP_BASE}
        initialEntries={[location.pathname]}
      >
        <LuhApp />
      </MemoryRouter>
    );
  }

  return (
    <BrowserRouter basename={LUH_APP_BASE}>
      <LuhApp />
    </BrowserRouter>
  );
}
