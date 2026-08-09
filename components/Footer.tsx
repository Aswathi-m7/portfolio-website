import { footer } from "@/data/footer";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 px-8 py-14 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-950 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {footer.name}
            </h2>

            <p className="mt-3 leading-7 text-gray-600 dark:text-gray-400">
              {footer.tagline}
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Quick Links
            </h3>

            <div className="mt-4 flex flex-col gap-3">
              {footer.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-gray-600 transition-colors duration-300 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Social
            </h3>

            <div className="mt-4 flex flex-col gap-3">
              {footer.social.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 transition-colors duration-300 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-200 pt-6 text-center text-sm text-gray-500 dark:border-zinc-800 dark:text-gray-500">
          © {new Date().getFullYear()} {footer.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}