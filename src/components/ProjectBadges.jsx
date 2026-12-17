// Small labels that highlight a project, e.g. ["Live", "Own backend"].
// A label starting with "Live" gets a pulsing green dot.
import { useLanguage } from "../i18n/LanguageContext";

const ProjectBadges = ({ badges, className = "" }) => {
  const { t } = useLanguage();
  if (!badges?.length) return null;
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label="Highlights">
      {badges.map((badge) => (
        <li
          key={badge}
          className="flex items-center gap-1.5 rounded-full bg-[var(--chip-bg)] text-[var(--text-strong)] text-xs font-semibold px-2.5 py-1"
        >
          {badge === "Live" && (
            <span className="size-2 rounded-full bg-green-600 motion-safe:animate-pulse" aria-hidden="true" />
          )}
          {t(`badge.${badge}`)}
        </li>
      ))}
    </ul>
  );
};

export default ProjectBadges;
