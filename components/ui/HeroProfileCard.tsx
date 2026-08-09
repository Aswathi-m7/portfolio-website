import Image from "next/image";

export default function HeroProfileCard() {
  return (
    <div className="group w-[390px] overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-3xl dark:border-zinc-700 dark:bg-zinc-900">
      <div className="flex h-[380px] items-end justify-center bg-gradient-to-b from-slate-50 to-slate-100 dark:from-zinc-800 dark:to-zinc-900">
        <Image
          src="/images/profile.png"
          alt="Aswathi M"
          width={300}
          height={380}
          priority
          className="h-[340px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="space-y-4 p-6">
        <div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            Aswathi M
          </h3>

          <p className="text-blue-600 dark:text-blue-400">
            AI Developer
          </p>
        </div>

        <div className="space-y-3 text-sm text-gray-600 dark:text-gray-300">
          <div>🎓 Computer Science Engineering Student</div>
          <div>🤖 AI & Machine Learning Enthusiast</div>
          <div>💻 Full Stack Developer</div>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-700 dark:bg-green-900/30 dark:text-green-400">
          <span className="h-2 w-2 rounded-full bg-green-500"></span>
          Available for Opportunities
        </div>
      </div>
    </div>
  );
}