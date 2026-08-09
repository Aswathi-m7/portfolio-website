"use client";

import Image from "next/image";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiDocumentText } from "react-icons/hi2";

import FadeUp from "@/components/animations/FadeUp";
import Floating from "@/components/animations/Floating";

export default function Hero() {
  return (
    <FadeUp>
      <section
        id="hero"
        className="mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center gap-16 px-6 py-20 lg:flex-row lg:px-12"
      >
        {/* Left Side */}
        <div className="flex-1 text-center lg:text-left">
          <p className="text-xl font-medium text-blue-600 dark:text-blue-400">
            👋 Hello, I'm
          </p>

          <h1 className="mt-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent md:text-6xl lg:text-7xl">
            Aswathi M
          </h1>

          <h2 className="mt-6 text-2xl font-semibold text-gray-700 dark:text-gray-300">
            AI Developer • Full Stack Developer
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-gray-600 dark:text-gray-400 lg:mx-0">
            Computer Science Engineering student passionate about
            Artificial Intelligence, Full Stack Development, and
            building scalable software solutions. I enjoy creating
            impactful applications that combine modern web technologies
            with AI.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
            <a
              href="#projects"
              className="rounded-xl bg-black px-7 py-3 font-medium text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-white dark:text-black"
            >
              View Projects
            </a>

            <a
              href="/resume.pdf"
              download
              className="rounded-xl border border-gray-300 px-7 py-3 font-medium transition-all duration-300 hover:-translate-y-1 hover:border-black hover:bg-black hover:text-white dark:border-zinc-600 dark:hover:border-white dark:hover:bg-white dark:hover:text-black"
            >
              Download Resume
            </a>
          </div>

          {/* Social Icons */}
          <div className="mt-10 flex justify-center gap-5 lg:justify-start">
            <SocialButton
              href="https://github.com/Aswathi-m7"
              label="GitHub"
            >
              <FaGithub size={24} />
            </SocialButton>

            <SocialButton
              href="https://linkedin.com/in/aswathim7"
              label="LinkedIn"
            >
              <FaLinkedin size={24} />
            </SocialButton>

            <SocialButton
              href="/resume.pdf"
              label="Resume"
            >
              <HiDocumentText size={24} />
            </SocialButton>
          </div>
        </div>

        {/* Right Side */}
          <div className="flex flex-1 justify-center">
            <Floating>
              <div className="overflow-hidden rounded-3xl border-4 border-gray-200 bg-white shadow-2xl dark:border-zinc-700 dark:bg-zinc-900">
                <Image
                  src="/images/profile.png"
                  alt="Aswathi M"
                  width={380}
                  height={500}
                  priority
                  className="h-[500px] w-[380px] object-cover"
                />
              </div>
            </Floating>
          </div>
      </section>
    </FadeUp>
  );
}

type SocialButtonProps = {
  href: string;
  label: string;
  children: React.ReactNode;
};

function SocialButton({
  href,
  label,
  children,
}: SocialButtonProps) {
  return (
    <a
      href={href}
      aria-label={label}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={
        href.startsWith("http")
          ? "noopener noreferrer"
          : undefined
      }
      className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-700 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:text-blue-600 hover:shadow-lg dark:border-zinc-700 dark:bg-zinc-900 dark:text-gray-300 dark:hover:border-blue-400 dark:hover:text-blue-400"
    >
      {children}
    </a>
  );
}