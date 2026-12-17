import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "../test/renderWithProviders";
import ProjectPage from "../pages/ProjectPage";
import Projects from "../components/Projects";
import ContactMeForm from "../components/ContactMeForm";
import Hero from "../components/Hero";
import { projectData } from "../projectData/projectData";

const projectRoute = (id) => ({ route: `/projects/${id}`, path: "/projects/:projectId" });

describe("home page", () => {
  it("introduces Anand", () => {
    renderWithProviders(<Hero />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /Hi, I'm\s*Anand Chetty,\s*Frontend Developer/
    );
  });

  it("gives the portrait a description for screen readers", () => {
    renderWithProviders(<Hero />);
    for (const img of screen.getAllByRole("img")) {
      expect(img).toHaveAccessibleName("Picture of Anand Chetty");
    }
  });
});

describe("projects page", () => {
  it("links every card to a project that exists", () => {
    renderWithProviders(<Projects />);
    const ids = projectData.map((p) => p.id);
    const links = screen.getAllByRole("link");
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      const id = link.getAttribute("href").replace("/projects/", "");
      expect(ids).toContain(id); // a broken card would lead to "Project not found"
    }
  });

  it("shows the Live badge on Hjerterom", () => {
    renderWithProviders(<Projects />);
    expect(screen.getByText("Live")).toBeInTheDocument();
  });
});

describe("project page", () => {
  it("shows the project's title, features and links", () => {
    renderWithProviders(<ProjectPage />, projectRoute("Hjerterom"));

    expect(screen.getByRole("heading", { level: 1, name: "Hjerterom" })).toBeInTheDocument();
    expect(screen.getByText("Item catalogue with category filters")).toBeInTheDocument();
    const hjerterom = projectData.find((p) => p.id === "Hjerterom");
    expect(screen.getByRole("link", { name: "View Website" })).toHaveAttribute(
      "href",
      hjerterom.demo
    );
  });

  it("says so when the project doesn't exist", () => {
    renderWithProviders(<ProjectPage />, projectRoute("does-not-exist"));
    expect(screen.getByText("Project not found.")).toBeInTheDocument();
  });

  it("shows and hides the reflections", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ProjectPage />, projectRoute("Endgame"));

    await user.click(screen.getByRole("button", { name: "Project Reflections" }));
    expect(screen.getByText(/Working on Assembly: Endgame/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Hide Reflections" }));
    expect(screen.queryByText(/Working on Assembly: Endgame/)).not.toBeInTheDocument();
  });

  it("opens a screenshot full size", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ProjectPage />, projectRoute("Hjerterom"));

    await user.click(screen.getByRole("button", { name: "Enlarge screenshot 2" }));
    expect(screen.getByAltText("Hjerterom screenshot 2, full size")).toBeInTheDocument();
  });

  it("is shown in Norwegian when Norwegian is chosen", () => {
    localStorage.setItem("lang", "no");
    renderWithProviders(<ProjectPage />, projectRoute("Hjerterom"));
    expect(screen.getByText("Varekatalog med kategorifiltre")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Se nettsiden" })).toBeInTheDocument();
  });
});

describe("contact form", () => {
  it("connects every label to its field (for screen readers)", () => {
    renderWithProviders(<ContactMeForm />);
    // getByLabelText only finds a field if its <label> is linked to it
    expect(screen.getByLabelText("Name")).toBeRequired();
    expect(screen.getByLabelText("Email")).toHaveAttribute("type", "email");
    expect(screen.getByLabelText("Message")).toBeRequired();
  });

  it("sends the form to FormSubmit", () => {
    renderWithProviders(<ContactMeForm />);
    const form = screen.getByRole("button", { name: "Send Message" }).closest("form");
    expect(form).toHaveAttribute("method", "POST");
    expect(form.getAttribute("action")).toMatch(/^https:\/\/formsubmit\.co\//);
  });
});
