import { describe, it, expect } from "vitest";
import { projectData } from "../projectData/projectData";
import { projectData as chatbotProjectData } from "../../functions/projectData/projectData";

describe("project data", () => {
  it("gives every project a unique id", () => {
    const ids = projectData.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(projectData.map((p) => [p.id, p]))(
    "%s has the fields the project page needs",
    (_id, project) => {
      expect(project.title).toBeTruthy();
      expect(project.description).toBeTruthy();
      expect(Array.isArray(project.features)).toBe(true);
      expect(Array.isArray(project.images)).toBe(true);
      expect(Array.isArray(project.techStack)).toBe(true);
    }
  );

  it("marks Hjerterom as live", () => {
    const hjerterom = projectData.find((p) => p.id === "Hjerterom");
    expect(hjerterom.badges).toContain("Live");
    expect(hjerterom.demo).toMatch(/^https:\/\//);
  });

  it("keeps the chatbot's copy in step with the site", () => {
    // The chatbot (functions/) has its own copy of the projects. If one is
    // updated and the other isn't, the bot gives outdated answers.
    const siteIds = projectData.map((p) => p.id).sort();
    const botIds = chatbotProjectData.map((p) => p.id).sort();
    expect(botIds).toEqual(siteIds);

    for (const project of projectData) {
      const botProject = chatbotProjectData.find((p) => p.id === project.id);
      expect(botProject.description, project.id).toBe(project.description);
    }
  });
});
