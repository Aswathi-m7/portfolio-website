import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen px-6 py-20 lg:px-20"
    >
      <h2 className="mb-16 text-center text-4xl font-bold">
        About Me
      </h2>

      <div className="flex flex-col items-center gap-12 lg:flex-row">

        {/* Left */}

        <div className="flex justify-center lg:w-1/3">
          <Image
            src="/images/profile.png"
            alt="Profile"
            width={300}
            height={300}
            className="rounded-2xl shadow-xl object-cover"
          />
        </div>

        {/* Right */}

        <div className="lg:w-2/3">

          <p className="text-lg leading-8 text-gray-600">
            I'm a Computer Science Engineering student with a passion
            for Artificial Intelligence, Full Stack Development,
            and solving real-world problems through technology.
          </p>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            I enjoy building scalable web applications, exploring
            machine learning, and continuously learning modern
            technologies to improve my skills.
          </p>

        </div>

      </div>
    </section>
  );
}