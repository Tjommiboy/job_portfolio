import { useParams } from "react-router-dom";
import { projectData } from "../projectData/projectData";
import { useRef, useState } from "react";
import ProjectBadges from "../components/ProjectBadges";
import { localizeProject } from "../projectData/localizeProject";
import { useLanguage } from "../i18n/LanguageContext";

const ProjectPage = () => {
  const { projectId } = useParams();
  const { lang, t } = useLanguage();
  const [showReflections, setShowReflections] = useState(false);
  const [enlarged, setEnlarged] = useState(null); // the screenshot shown big
  const dialogRef = useRef(null);

  // Open a screenshot full size in a <dialog> (the browser's built-in pop-up:
  // it traps keyboard focus and closes with Escape for free).
  function openImage(index) {
    setEnlarged(index);
    dialogRef.current?.showModal();
  }

  function toggleReflections() {
    setShowReflections((prev) => !prev);
  }
  const project = localizeProject(
    projectData.find((p) => p.id === projectId),
    lang
  );

  if (!project) {
    return <div className="text-center p-4">{t("project.notFound")}</div>;
  }

  return (
    <div className="container mx-auto p-4 glass rounded-ui text-[var(--generic-2)]">
      <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2 gap-2 justify-between">
        {/* Phones: badge on the same line as the title, pushed right */}
        <div className="flex items-center justify-between gap-2">
          <h1 className="text-3xl font-bold text-gradient-secondary">
            {project.title}
          </h1>
          <ProjectBadges badges={project.badges} className="sm:hidden" />
        </div>
        <div className="flex items-center gap-2 mb-2">
          {/* Wider screens: badge just before the buttons */}
          <ProjectBadges badges={project.badges} className="max-sm:hidden" />
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-orange-500/90 to-yellow-600/60 text-white font-semibold rounded-ui px-4 py-2 shadow-md hover:shadow-xl transform hover:scale-105 transition-all duration-300 hover:bg-gradient-to-r hover:from-orange-500/90 hover:to-yellow-600/90"
          >
            {t("project.website")}
          </a>

          {/* Repo button: more serious / professional */}
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-orange-500/90 to-yellow-600/60 text-white font-semibold rounded-ui px-4 py-2 shadow-md hover:shadow-xl transform hover:scale-105 transition-all duration-300 hover:bg-gradient-to-r hover:from-orange-500/90 hover:to-orange-600/90"
          >
            {t("project.repo")}
          </a>
        </div>
      </div>
      <div>
        <div>
          <p className="mb-2">{project.description}</p>

          <h2 className="mt-4 mb-2 text-sm font-semibold uppercase tracking-wide">
            {t("project.features")}
          </h2>
          {/* list-disc = bullet points; marker: colours only the bullets;
              sm:columns-2 = two columns from 640px up */}
          <ul className="list-disc pl-5 space-y-1 text-sm marker:text-orange-500 sm:columns-2 gap-x-8">
            {project.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
        </div>

        {/* Small thumbnails; click (or Enter) to see one full size */}
        <h2 className="mt-4 mb-2 text-sm font-semibold uppercase tracking-wide">
          {t("project.screenshots")}
        </h2>
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2">
          {project.images.map((src, index) => (
            <button
              key={index}
              type="button"
              onClick={() => openImage(index)}
              aria-label={`${t("project.enlarge")} ${index + 1}`}
              className="rounded-ui overflow-hidden hover:opacity-80 transition-opacity"
            >
              <img
                src={src}
                alt={`${project.title} ${t("project.screenshot")} ${index + 1}`}
                className="w-full aspect-[4/3] object-cover object-top"
              />
            </button>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setEnlarged(null)}
        onClick={(e) => e.target === dialogRef.current && dialogRef.current.close()}
        className="p-0 rounded-ui bg-transparent max-w-[95vw] max-h-[90vh] backdrop:bg-black/80"
      >
        {enlarged !== null && (
          <img
            src={project.images[enlarged]}
            alt={`${project.title} ${t("project.screenshot")} ${enlarged + 1}, ${t("project.fullSize")}`}
            className="max-w-[95vw] max-h-[78vh] object-contain"
          />
        )}
        <form method="dialog" className="text-center">
          <button className="mt-2 px-4 py-2 rounded-ui bg-orange-700 text-white">
            {t("project.close")}
          </button>
        </form>
      </dialog>

      <div className="flex justify-end flex-wrap gap-2 mt-3">
        {/* Reflections button: neutral */}
        <button
          onClick={toggleReflections}
          className="bg-gradient-to-r from-gray-300/70 to-gray-400/70 text-gray-800 font-semibold rounded-ui px-4 py-2 shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300 hover:bg-gradient-to-r hover:from-gray-300/90 hover:to-gray-400/90 hover:text-gray-900 "
        >
          {showReflections ? t("project.hideReflections") : t("project.showReflections")}
        </button>
      </div>

      {showReflections && (
        <div className="mt-4">
          {project.reflections.split("\n\n").map((para, idx) => (
            <p key={idx} className="mb-4">
              {para}
            </p>
          ))}
        </div>
      )}

      <h2 className="mt-6 text-xl font-semibold">{t("project.builtWith")}</h2>
      <section className="flex mt-2">
        <ul className="flex bg-amber-200/20 p-2 rounded-ui flex-wrap gap-4 p-0 list-none">
          {project.techStack.map((tech) => (
            <li
              key={tech.name}
              className="flex items-center gap-2 bg-[var(--chip-bg)] px-2 py-1 rounded-ui"
            >
              {tech.logo && (
                <img
                  src={tech.logo}
                  alt={`${tech.name} ${t("project.logo")}`}
                  width="24"
                  height="24"
                />
              )}
              <span>{tech.name}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default ProjectPage;
