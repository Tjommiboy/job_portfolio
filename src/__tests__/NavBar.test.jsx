import { describe, it, expect } from "vitest";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "../test/renderWithProviders";
import NavBar from "../components/NavBar";

describe("sidebar", () => {
  it("links to every page", () => {
    renderWithProviders(<NavBar />);
    const nav = screen.getByRole("navigation");
    expect(within(nav).getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(within(nav).getByRole("link", { name: "Projects" })).toHaveAttribute("href", "/Projects");
    expect(within(nav).getByRole("link", { name: "Contact" })).toHaveAttribute("href", "/Contact");
  });

  it("opens external links safely in a new tab", () => {
    renderWithProviders(<NavBar />);
    for (const name of ["CV", "LinkedIn", "Github"]) {
      const link = screen.getByRole("link", { name });
      expect(link).toHaveAttribute("target", "_blank");
      // noopener stops the new tab from controlling this page
      expect(link).toHaveAttribute("rel", expect.stringContaining("noopener"));
    }
  });

  it("marks the page you are on", () => {
    renderWithProviders(<NavBar />, { route: "/Projects" });
    const nav = screen.getByRole("navigation");
    expect(within(nav).getByRole("link", { name: "Projects" })).toHaveClass("nav-active");
    expect(within(nav).getByRole("link", { name: "Home" })).not.toHaveClass("nav-active");
  });

  it("translates the menu when the language changes", async () => {
    const user = userEvent.setup();
    renderWithProviders(<NavBar />);

    await user.click(screen.getByRole("button", { name: /Language/ }));
    const nav = screen.getByRole("navigation");
    expect(within(nav).getByRole("link", { name: "Hjem" })).toBeInTheDocument();
    expect(within(nav).getByRole("link", { name: "Prosjekter" })).toBeInTheDocument();
  });

  it("closes the phone menu with the Escape key", async () => {
    const user = userEvent.setup();
    renderWithProviders(<NavBar />);

    await user.click(screen.getByRole("button", { name: "Open menu" }));
    expect(screen.getByRole("button", { name: "Close menu" })).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("button", { name: "Close menu" })).not.toBeInTheDocument();
  });
});
