import { Link } from "react-router-dom";
import ProjectBadges from "./ProjectBadges";
import { useLanguage } from "../i18n/LanguageContext";

const ProjectCard = ({ title, description, image, technologies, link, badges }) => {
  const { t } = useLanguage();
  const isExternal = link?.startsWith("http");

  const CardContent = () => (
    <div className="flex flex-col h-full glass text-[var(--generic-2)] p-4 rounded-ui transition-shadow duration-300 cursor-pointer hover:bg-[var(--transparent-bg)] hover:text-[var(--natural-4)]group-hover:scale-110 ">
      <div className="flex items-start justify-between gap-2 mb-1">
        <h3 className="text-xl font-semibold text-gradient-secondary">
          {title}
        </h3>
        <ProjectBadges badges={badges} className="shrink-0 mt-1" />
      </div>
      <img
        src={image}
        alt={title}
        className="w-full h-40 object-cover object-top rounded-ui mb-2"
      />

      <p className="text-sm text-[var(--generic-8)] mb-2 line-clamp-3">
        {description}
      </p>

      <p className="text-xs mt-auto">{t("project.tech")}: {technologies}</p>
    </div>
  );

  return isExternal ? (
    <a href={link} target="_blank" rel="noopener noreferrer">
      <CardContent />
    </a>
  ) : (
    <Link to={`/projects/${link}`}>
      <CardContent />
    </Link>
  );
};

export default ProjectCard;
