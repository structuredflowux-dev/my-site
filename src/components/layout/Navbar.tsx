export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-6 border-b">
      <div className="font-bold text-xl">
        MySite
      </div>

      <div className="flex gap-6">
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/projects">Projects</a>
      </div>
    </nav>
  );
}