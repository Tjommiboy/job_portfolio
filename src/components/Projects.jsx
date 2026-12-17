import ProjectCard from "./ProjectCards";
import { Link } from "react-router-dom";

const Projects = () => {
  return (
    <div className="container mx-auto md:px-4 ">
      {/* <h2 className="text-4xl font-bold mb-6 text-center text-[var(--natural-7)] [text-shadow:3px_3px_8px_rgba(255,255,255,0.3)]">
        Project Evolution
      </h2> */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        <ProjectCard
          title="Hjerterom"
          badges={["Live"]}
          description="Live website for a real second-hand shop in Bergen, with its own backend: staff manage items, events and news in Sanity CMS."
          image="/images/hjerterom1.jpg"
          technologies="Next.js, TypeScript, React, Sanity CMS, Vercel"
          link="Hjerterom"
        />
        <ProjectCard
          title="Vendor Form"
          description="This vendor-form is created for company´s to evaluate vendors and their products.This project was built using Claude AI."
          image="images/vendorform.jpg"
          technologies="React, Tailwind, Vite, CSS, GitHub,JSON,Render,Netlify"
          link="Vendorform"
        />
        <ProjectCard
          title="Holidaze"
          description="Holidaze is an accommodation platform."
          image="images/holidaze11.jpg"
          technologies="React, Tailwind, Vite, CSS, GitHub, REST API, JSON,Netlify,Figma"
          link="Exam_Project"
        />
        <ProjectCard
          title="Endgame"
          description="Scrimba course where I´ve built the Endgame:Hangman"
          image="images/Endgame 5.png"
          technologies="React, Vite, CSS, GitHub,JSON,Render,Netlify"
          link="Endgame"
        />
        <ProjectCard
          title="Gimmi Bid N´Sell"
          description="Responsive eCommerce store using the Noroff Online Shop API"
          image="/images/JF_HP.jpeg"
          technologies="React, Tailwind, Vite, CSS, GitHub, REST API, JSON,Netlify,Figma"
          link="javascript_frameworks"
        />

        <ProjectCard
          title="Job Finder"
          description="This is a react course I took initially to learn the basics of React."
          image="images/reactProject2.jpeg"
          technologies="React, Tailwind, Vite, CSS, GitHub,JSON,Render,Netlify"
          link="ReactCourse"
        />
      </div>
    </div>
  );
};

export default Projects;
