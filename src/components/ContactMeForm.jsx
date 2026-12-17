// ContactForm.jsx
import { useLanguage } from "../i18n/LanguageContext";

export default function ContactForm() {
  const { t } = useLanguage();
  return (
    <div className="container mx-auto md:px-4 ">
      <h2 className="text-4xl font-bold mb-6 text-center block text-gradient-secondary  [text-shadow:0px_3px_8px_rgba(255,255,255,0.2)]">
        {t("contact.title")}
      </h2>
      <div className="max-w-lg mx-auto glass rounded-ui p-5 md:p-8">
        {/* Step 1: CONNECT FORM */}
        <form
          action="https://formsubmit.co/anandchetty5071@gmail.com"
          method="POST"
          className="space-y-4"
        >
          {/* Optional: Disable CAPTCHA */}
          <input type="hidden" name="_captcha" value="false" />

          {/* Step 2: ADD NAME ATTRIBUTES */}
          <div>
            <label
              className="block text-sm font-medium mb-1 text-gradient-secondary  [text-shadow:0px_3px_8px_rgba(255,255,255,0.2)]"
              htmlFor="name"
            >
              {t("contact.name")}
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full text-[var(--input-text)] bg-orange-500/10 px-4 py-2 border border-[var(--input-border)] rounded-ui focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>

          <div>
            <label
              className="block text-sm font-medium mb-1 text-gradient-secondary [text-shadow:0px_3px_8px_rgba(255,255,255,0.2)]"
              htmlFor="email"
            >
              {t("contact.email")}
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full text-[var(--input-text)] bg-orange-500/10 px-4 py-2 border border-[var(--input-border)] rounded-ui focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>

          <div>
            <label
              className="block text-sm font-medium mb-1 text-gradient-secondary  [text-shadow:0px_3px_8px_rgba(255,255,255,0.2)]"
              htmlFor="message"
            >
              {t("contact.message")}
            </label>
            <textarea
              id="message"
              name="message"
              rows="5"
              required
              className="w-full text-[var(--input-text)] bg-orange-500/10  px-4 py-2 border border-[var(--input-border)] rounded-ui focus:outline-none focus:ring-2 focus:ring-orange-400"
            ></textarea>
          </div>

          {/* Step 3: SUBMIT FORM */}
          <button
            type="submit"
            className="w-full text-white bg-orange-700 p-2 rounded-ui hover:bg-orange-800 transition-colors duration-200 hover:animate-pulse-once"
          >
            {t("contact.send")}
          </button>
        </form>
      </div>
    </div>
  );
}
