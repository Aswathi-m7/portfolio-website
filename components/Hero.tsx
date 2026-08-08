import Image from "next/image";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiDocumentText } from "react-icons/hi2";

export default function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-screen flex-col-reverse items-center justify-center gap-12 px-6 lg:flex-row lg:px-20"
    >
      {/* Left Side */}
      <div className="w-full text-center lg:w-1/2 lg:text-left">
        <h3 className="text-lg md:text-xl font-medium">
          👋 Hello, I'm
        </h3>

        <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Aswathi M
        </h1>

        <h2 className="mt-4 text-xl md:text-2xl text-gray-600">
          AI Developer | Full Stack Developer
        </h2>

        <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
          Computer Science Engineering student passionate about Artificial Intelligence,
          Full Stack Development, and building scalable software solutions. I enjoy
          creating impactful projects that combine modern web technologies with AI.
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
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

        <div className="mt-8 flex justify-center gap-6 lg:justify-start">
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub className="text-3xl transition hover:scale-110" />
          </a>

          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin className="text-3xl transition hover:scale-110" />
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
          >
            <HiDocumentText className="text-3xl transition hover:scale-110" />
          </a>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex w-full justify-center lg:w-1/2">
        <Image
          src="/images/profile.png"
          alt="Aswathi M"
          width={300}
          height={300}
          className="rounded-full border-4 border-gray-200 shadow-xl object-cover lg:h-[350px] lg:w-[350px]"
        />
      </div>
    </section>
  );
}