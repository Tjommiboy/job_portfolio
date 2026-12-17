import { projectDataNo } from "./projectData.no";
import { projectDataTh } from "./projectData.th";

const translations = { no: projectDataNo, th: projectDataTh };

// Returns the project with its texts in the chosen language. English is the
// original in projectData.js, so it needs no translation file.
export function localizeProject(project, lang) {
  if (!project || !translations[lang]) return project;
  return { ...project, ...translations[lang][project.id] };
}
