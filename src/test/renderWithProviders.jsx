import { render } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "../i18n/LanguageContext";

// Draws a component the way the real site does: inside the language
// provider and a router. "route" is the address to pretend we are on, and
// "path" is the route pattern (for pages that read :projectId).
export function renderWithProviders(ui, { route = "/", path = "*" } = {}) {
  return render(
    <LanguageProvider>
      <MemoryRouter initialEntries={[route]}>
        <Routes>
          <Route path={path} element={ui} />
        </Routes>
      </MemoryRouter>
    </LanguageProvider>
  );
}
