import { contact } from "@/data/contact";

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen px-6 py-20 lg:px-20"
    >
      <h2 className="mb-12 text-center text-4xl font-bold">
        Get In Touch
      </h2>

      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">

        {/* Left Side */}

        <div>

          <h3 className="text-2xl font-semibold">
            Let's Connect
          </h3>

          <p className="mt-4 text-gray-600">
            Have a project idea, internship opportunity,
            or just want to connect? Feel free to reach out.
          </p>

          <div className="mt-8 space-y-4">

            <p>
              <strong>Email:</strong> {contact.email}
            </p>

            <p>
              <strong>Location:</strong> {contact.location}
            </p>

          </div>

          <div className="mt-8 flex gap-6">

            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>

            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>

            <a href={contact.resume}>
              Resume
            </a>

          </div>

        </div>

        {/* Right Side */}

        <form className="space-y-6">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full rounded-lg border p-3"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full rounded-lg border p-3"
          />

          <textarea
            rows={6}
            placeholder="Your Message"
            className="w-full rounded-lg border p-3"
          />

          <button
            type="submit"
            className="rounded-lg bg-black px-6 py-3 text-white transition hover:bg-gray-800"
          >
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}