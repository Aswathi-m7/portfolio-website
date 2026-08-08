import { footer } from "@/data/footer";

export default function Footer() {
  return (
    <footer className="border-t bg-gray-50 px-6 py-12">

      <div className="mx-auto max-w-6xl">

        <h2 className="text-2xl font-bold">
          {footer.name}
        </h2>

        <p className="mt-3 text-gray-600">
          {footer.tagline}
        </p>

        {/* Navigation */}

        <div className="mt-8 flex flex-wrap gap-6">

          {footer.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="transition hover:text-blue-600"
            >
              {link.label}
            </a>
          ))}

        </div>

        {/* Social */}

        <div className="mt-8 flex flex-wrap gap-6">

          {footer.social.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-blue-600"
            >
              {item.label}
            </a>
          ))}

        </div>

        <div className="mt-10 border-t pt-6 text-center text-sm text-gray-500">

          © {new Date().getFullYear()} {footer.name}. All rights reserved.

        </div>

      </div>

    </footer>
  );
}