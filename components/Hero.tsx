import Image from "next/image";
import { Github, Linkedin, FileText } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-screen items-center px-20"
    >
      {/* Left Side */}
      <div className="w-1/2">
        <h3 className="text-xl font-medium">
          👋 Hello, I'm
        </h3>

        <h1 className="mt-4 text-6xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Aswathi M
        </h1>

        <h2 className="mt-4 text-2xl text-gray-600">
          AI Developer | Full Stack Developer
        </h2>

        <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
          Computer Science Engineering student passionate about Artificial Intelligence,
          Full Stack Development, and building scalable software solutions. I enjoy
          creating impactful projects that combine modern web technologies with AI.
        </p>

        <div className="mt-8 flex gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-black px-6 py-3 text-white transition hover:scale-105 hover:bg-gray-800"
          >
            View Projects
          </a>

          <a
            href="/resume.pdf"
            download
            className="rounded-lg border border-black px-6 py-3 transition hover:bg-black hover:text-white"
          >
            Download Resume
          </a>
        </div>

        <div className="mt-8 flex gap-6">
          <a
            href="https://github.com/Aswathi-m7"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github className="h-7 w-7 transition hover:scale-110" />
          </a>

          <a
            href="https://linkedin.com/in/aswathim7"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin className="h-7 w-7 transition hover:scale-110" />
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
          >
            <FileText className="h-7 w-7 transition hover:scale-110" />
          </a>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex w-1/2 justify-center">
        <Image
          src="/images/profile.png"
          alt="Aswathi M"
          width={350}
          height={350}
          className="rounded-full border-4 border-gray-200 shadow-xl object-cover"
        />
      </div>
    </section>
  );
}