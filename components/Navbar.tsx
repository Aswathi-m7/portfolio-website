"use client";

import navLinks from "@/data/navLinks";
import ThemeToggle from "@/components/ui/ThemeToggle";

export default function Navbar() {
  return (
    <header
      className="
        sticky
        top-0
        z-50
        border-b
        border-gray-200/70
        bg-white/80
        backdrop-blur-md
        transition-all
        duration-300
        dark:border-zinc-800/70
        dark:bg-zinc-950/80
      "
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-8 lg:px-20">
        {/* Logo */}

        <a
          href="#home"
          className="
            text-2xl
            font-bold
            tracking-tight
            text-gray-900
            transition-colors
            duration-300
            hover:text-blue-600
            dark:text-white
            dark:hover:text-blue-400
          "
        >
          Aswathi M
        </a>

        {/* Navigation */}

        <ul className="flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="
                  text-[15px]
                  font-medium
                  text-gray-700
                  transition-colors
                  duration-300
                  hover:text-blue-600
                  dark:text-gray-300
                  dark:hover:text-blue-400
                "
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Side */}

        <div className="flex items-center gap-4">
          <ThemeToggle />

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="
              rounded-xl
              bg-black
              px-5
              py-2.5
              text-sm
              font-semibold
              text-white
              shadow-md
              transition-all
              duration-300
              hover:-translate-y-0.5
              hover:shadow-lg
              dark:bg-white
              dark:text-black
            "
          >
            Resume
          </a>
        </div>
      </nav>
    </header>
  );
}