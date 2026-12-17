import { useLanguage } from "../i18n/LanguageContext";

const Hero = () => {
  const { t } = useLanguage();
  return (
    <div className="container flex flex-col lg:flex-row justify-center items-stretch p-2 rounded-ui gap-3">
      {/* TEXT COLUMN */}
      <div className="lg:w-1/2 flex flex-col">
        {/* H1 */}
        <h1 className="mb-2 text-5xl md:text-6xl lg:text-7xl text-[var(--text-strong)] [text-shadow:0px_3px_8px_rgba(255,255,255,0.2)]">
          {t("hero.hi")}{" "}
          <span className="block text-gradient-secondary">
            Anand Chetty,
          </span>
          {t("hero.role")}
        </h1>

        <div className="block lg:hidden glass p-2 rounded-ui my-2">
          <img
            className="rounded-ui object-cover w-full h-full lg:h-1/2"
            src="/images/Portrett.jpg"
            alt={t("hero.alt")}
          />
        </div>

        <p className="glass p-4 text-lg md:text-xl text-[var(--generic-2)] rounded-ui w-full">
          {t("hero.p1")}
          <br />
          <br />
          {t("hero.p2")}
        </p>
      </div>

      <div className="hidden lg:flex lg:w-1/2 glass p-2 rounded-ui items-center justify-center">
        <img
          className="rounded-ui object-cover w-full h-full"
          src="/images/Portrett.jpg"
          alt={t("hero.alt")}
        />
      </div>
    </div>
  );
};

export default Hero;
