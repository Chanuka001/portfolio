import ThemeToggle from "./ThemeToggle";
import { Code } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="
    fixed top-0 w-full z-50
    bg-white/90 dark:bg-gray-950/95
    backdrop-blur
    border-b border-gray-200 dark:border-gray-800
  ">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        

<a
  href="#home"
  className="flex items-center justify-center
             w-10 h-10 rounded-full
             bg-blue-600 text-white
             font-bold text-lg"
>
  CH
</a>




        <div className="flex items-center gap-6">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>

          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
