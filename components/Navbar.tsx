import navLinks from "@/data/navLinks";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 shadow-md">
      <h1 className="text-2xl font-bold">Aswathi M</h1>

      <ul className="flex gap-6">
        {navLinks.map((link) => (
          <li key={link.name}>
            <a href={link.href}>{link.name}</a>
          </li>
        ))}
      </ul>

      <button className="rounded-lg bg-black px-4 py-2 text-white">
        Resume
      </button>
    </nav>
  );
}