// ContactForm.jsx
export default function ContactForm() {
  return (
    <div className="container mx-auto px-4 ">
      <h2 className="text-4xl font-bold mb-6 text-center block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-400  [text-shadow:0px_3px_8px_rgba(255,255,255,0.2)]">
        Contact Me
      </h2>
      <div className="max-w-lg mx-auto bg-[rgb(var(--color-bg)/0.5)] backdrop-blur-sm rounded-xl p-8 border border-[var(--panel-border)]">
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
              className="block text-sm font-medium mb-1 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-400  [text-shadow:0px_3px_8px_rgba(255,255,255,0.2)]"
              htmlFor="name"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full text-[var(--input-text)] bg-orange-500/10 px-4 py-2 border border-[var(--input-border)] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>

          <div>
            <label
              className="block text-sm font-medium mb-1 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-400 [text-shadow:0px_3px_8px_rgba(255,255,255,0.2)]"
              htmlFor="email"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full text-[var(--input-text)] bg-orange-500/10 px-4 py-2 border border-[var(--input-border)] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>

          <div>
            <label
              className="block text-sm font-medium mb-1 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-400  [text-shadow:0px_3px_8px_rgba(255,255,255,0.2)]"
              htmlFor="message"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="5"
              required
              className="w-full text-[var(--input-text)] bg-orange-500/10  px-4 py-2 border border-[var(--input-border)] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400"
            ></textarea>
          </div>

          {/* Step 3: SUBMIT FORM */}
          <button
            type="submit"
            className="w-full text-white bg-orange-700 p-2 rounded hover:bg-orange-800 transition-colors duration-200 hover:animate-pulse-once"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
