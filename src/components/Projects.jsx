import ProjectCard from "./ProjectCards";
import { useLanguage } from "../i18n/LanguageContext";

const Projects = () => {
  const { lang } = useLanguage();
  return (
    <div className="container mx-auto md:px-4 ">
      {/* <h2 className="text-4xl font-bold mb-6 text-center text-[var(--natural-7)] [text-shadow:3px_3px_8px_rgba(255,255,255,0.3)]">
        Project Evolution
      </h2> */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        <ProjectCard
          title="Hjerterom"
          badges={["Live"]}
          description={
            {
              en: "Live website for a real second-hand shop in Bergen, with its own backend: staff manage items, events and news in Sanity CMS.",
              no: "Nettside i drift for en ekte bruktbutikk i Bergen, med egen backend: de ansatte styrer varer, arrangementer og nyheter i Sanity CMS.",
              th: "เว็บไซต์ที่ใช้งานจริงของร้านขายของมือสองในเมืองแบร์เกน พร้อม backend ของตัวเอง: พนักงานจัดการสินค้า กิจกรรม และข่าวสารใน Sanity CMS",
            }[lang]
          }
          image="/images/hjerterom1.jpg"
          technologies="Next.js, TypeScript, React, Sanity CMS, Vercel"
          link="Hjerterom"
        />
        <ProjectCard
          title="Vendor Form"
          description={
            {
              en: "This vendor-form is created for company´s to evaluate vendors and their products.This project was built using Claude AI.",
              no: "Dette leverandørskjemaet er laget for at bedrifter skal kunne vurdere leverandører og produktene deres. Prosjektet ble bygget med Claude AI.",
              th: "แบบฟอร์มสำหรับให้บริษัทประเมินผู้ขายและผลิตภัณฑ์ของพวกเขา โปรเจกต์นี้สร้างด้วย Claude AI",
            }[lang]
          }
          image="images/vendorform.jpg"
          technologies="React, Tailwind, Vite, CSS, GitHub,JSON,Render,Netlify"
          link="Vendorform"
        />
        <ProjectCard
          title="Holidaze"
          description={
            {
              en: "Holidaze is an accommodation platform.",
              no: "Holidaze er en plattform for overnatting.",
              th: "Holidaze เป็นแพลตฟอร์มสำหรับจองที่พัก",
            }[lang]
          }
          image="images/holidaze11.jpg"
          technologies="React, Tailwind, Vite, CSS, GitHub, REST API, JSON,Netlify,Figma"
          link="Exam_Project"
        />
        <ProjectCard
          title="Endgame"
          description={
            {
              en: "Scrimba course where I´ve built the Endgame:Hangman",
              no: "Scrimba-kurs der jeg har bygget Endgame: Hangman.",
              th: "คอร์สของ Scrimba ที่ฉันสร้างเกม Endgame: Hangman",
            }[lang]
          }
          image="images/Endgame 5.png"
          technologies="React, Vite, CSS, GitHub,JSON,Render,Netlify"
          link="Endgame"
        />
        <ProjectCard
          title="Gimmi Bid N´Sell"
          description={
            {
              en: "Responsive eCommerce store using the Noroff Online Shop API",
              no: "Responsiv nettbutikk som bruker Noroffs Online Shop API.",
              th: "ร้านค้าออนไลน์แบบ responsive ที่ใช้ Noroff Online Shop API",
            }[lang]
          }
          image="/images/JF_HP.jpeg"
          technologies="React, Tailwind, Vite, CSS, GitHub, REST API, JSON,Netlify,Figma"
          link="javascript_frameworks"
        />

        <ProjectCard
          title="Job Finder"
          description={
            {
              en: "This is a react course I took initially to learn the basics of React.",
              no: "Et React-kurs jeg tok for å lære det grunnleggende i React.",
              th: "คอร์ส React ที่ฉันเรียนเพื่อเริ่มต้นเรียนรู้พื้นฐานของ React",
            }[lang]
          }
          image="images/reactProject2.jpeg"
          technologies="React, Tailwind, Vite, CSS, GitHub,JSON,Render,Netlify"
          link="ReactCourse"
        />
      </div>
    </div>
  );
};

export default Projects;
