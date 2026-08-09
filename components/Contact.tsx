import { contact } from "@/data/contact";

export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12"
    >
      {/* Heading */}
      <div className="mb-16 text-center">
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
          Get In Touch
        </h2>

        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
          Interested in collaborating, discussing a project, or simply saying
          hello? I'd love to hear from you.
        </p>
      </div>

      {/* Centered Content */}
      <div className="mx-auto max-w-3xl space-y-8">

        {/* Contact Card */}
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-md dark:border-zinc-700 dark:bg-zinc-900">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            Let's Connect
          </h3>

          <p className="mt-5 leading-7 text-gray-600 dark:text-gray-400">
            Have a project idea, internship opportunity, or just want to
            connect? Feel free to reach out through email or connect with me
            on GitHub and LinkedIn.
          </p>

          <div className="mt-8 space-y-5">
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">
                Email
              </p>

              <a
                href={`mailto:${contact.email}`}
                className="text-blue-600 hover:underline dark:text-blue-400"
              >
                {contact.email}
              </a>
            </div>

            <div>
              <p className="font-semibold text-gray-900 dark:text-white">
                Location
              </p>

              <p className="text-gray-600 dark:text-gray-400">
                {contact.location}
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-black px-5 py-2 text-white transition-all duration-300 hover:scale-105 hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
            >
              GitHub
            </a>

            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-black px-5 py-2 transition-all duration-300 hover:bg-black hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-black"
            >
              LinkedIn
            </a>

            <a
              href={contact.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-black px-5 py-2 transition-all duration-300 hover:bg-black hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-black"
            >
              Resume
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <form className="rounded-2xl border border-gray-200 bg-white p-8 shadow-md dark:border-zinc-700 dark:bg-zinc-900">
          <div className="space-y-6">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full rounded-lg border border-gray-300 bg-white p-3 outline-none transition focus:border-blue-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full rounded-lg border border-gray-300 bg-white p-3 outline-none transition focus:border-blue-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"
            />

            <textarea
              rows={6}
              placeholder="Your Message"
              className="w-full rounded-lg border border-gray-300 bg-white p-3 outline-none transition focus:border-blue-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"
            />

            <button
              type="submit"
              className="w-full rounded-lg bg-black px-6 py-3 text-white transition-all duration-300 hover:scale-[1.02] hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
            >
              Send Message
            </button>
          </div>
        </form>

      </div>
    </section>
  );
}