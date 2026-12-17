// Runs before every test file.
import "@testing-library/jest-dom/vitest"; // adds checks like toBeInTheDocument()
import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";

// jsdom (the fake browser) is missing a few browser features the site uses.
// These stand-ins do nothing, but stop the components from crashing.
Element.prototype.scrollIntoView = vi.fn();
window.scrollTo = vi.fn();
HTMLDialogElement.prototype.showModal = function () {
  this.open = true;
};
HTMLDialogElement.prototype.close = function () {
  this.open = false;
};
window.matchMedia ??= (query) => ({
  matches: false,
  media: query,
  addEventListener: () => {},
  removeEventListener: () => {},
  addListener: () => {},
  removeListener: () => {},
});

afterEach(() => {
  cleanup(); // remove what the last test drew
  localStorage.clear(); // forget the saved language
  document.documentElement.className = ""; // back to dark mode
  vi.restoreAllMocks();
});
