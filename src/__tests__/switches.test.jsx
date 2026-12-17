import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "../test/renderWithProviders";
import ThemeToggle from "../components/ThemeToggle";
import LanguageToggle from "../components/LanguageToggle";

describe("dark/light switch", () => {
  it("always starts in dark mode", () => {
    renderWithProviders(<ThemeToggle />);
    expect(screen.getByRole("switch", { name: "Light mode" })).not.toBeChecked();
    expect(document.documentElement).not.toHaveClass("light");
  });

  it("switches to light mode and back", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ThemeToggle />);
    const toggle = screen.getByRole("switch", { name: "Light mode" });

    await user.click(toggle);
    expect(toggle).toBeChecked();
    expect(document.documentElement).toHaveClass("light");

    await user.click(toggle);
    expect(document.documentElement).not.toHaveClass("light");
  });

  it("does not remember light mode for the next visit", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ThemeToggle />);
    await user.click(screen.getByRole("switch"));
    expect(localStorage.getItem("theme")).toBeNull();
  });
});

describe("language switch", () => {
  it("starts in English", () => {
    renderWithProviders(<LanguageToggle />);
    expect(screen.getByRole("button", { name: /Language: English/ })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe("en");
  });

  it("goes English → Norwegian → Thai → English", async () => {
    const user = userEvent.setup();
    renderWithProviders(<LanguageToggle />);
    const button = screen.getByRole("button");

    await user.click(button);
    expect(button).toHaveTextContent("NO");
    expect(document.documentElement.lang).toBe("nb");

    await user.click(button);
    expect(button).toHaveTextContent("TH");
    expect(document.documentElement.lang).toBe("th");

    await user.click(button);
    expect(button).toHaveTextContent("EN");
    expect(document.documentElement.lang).toBe("en");
  });

  it("remembers the chosen language for the next visit", async () => {
    const user = userEvent.setup();
    renderWithProviders(<LanguageToggle />);
    await user.click(screen.getByRole("button"));
    expect(localStorage.getItem("lang")).toBe("no");
  });

  it("starts in the saved language", () => {
    localStorage.setItem("lang", "th");
    renderWithProviders(<LanguageToggle />);
    expect(screen.getByRole("button")).toHaveTextContent("TH");
  });

  it("ignores a saved language the site doesn't have", () => {
    localStorage.setItem("lang", "de");
    renderWithProviders(<LanguageToggle />);
    expect(screen.getByRole("button")).toHaveTextContent("EN");
  });
});
