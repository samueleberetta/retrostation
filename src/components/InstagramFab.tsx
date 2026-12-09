import { LINKS } from "@/lib/links";
import { InstagramIcon } from "./icons";

export default function InstagramFab() {
  return (
    <a
      href={LINKS.instagram}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Seguici su Instagram"
      className="group fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex items-center gap-2 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[2px] shadow-[0_8px_24px_rgba(236,72,153,0.45)] hover:scale-105 active:scale-95 transition-transform"
    >
      <span className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-retro-dark text-white group-hover:bg-retro-darker transition-colors">
        <InstagramIcon className="w-6 h-6 sm:w-7 sm:h-7" />
      </span>
      <span className="pointer-events-none absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-retro-dark border border-retro-border px-3 py-1.5 text-xs font-heading font-semibold tracking-wider text-text-dark opacity-0 group-hover:opacity-100 transition-opacity">
        Seguici su Instagram
      </span>
    </a>
  );
}
