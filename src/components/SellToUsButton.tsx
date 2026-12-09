"use client";

import toast from "react-hot-toast";
import { LINKS, VENDI_MESSAGE } from "@/lib/links";
import { InstagramIcon } from "./icons";

export default function SellToUsButton({
  label = "SCRIVICI SU INSTAGRAM",
  className = "",
  colorClass = "bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600",
}: {
  label?: string;
  className?: string;
  colorClass?: string;
}) {
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(VENDI_MESSAGE);
          toast.success("Messaggio copiato! Incollalo nel DM.", { duration: 4000 });
        } catch {
          // Clipboard non disponibile: apriamo comunque il DM.
        }
        window.open(LINKS.instagramDm, "_blank", "noopener,noreferrer");
      }}
      className={`inline-flex items-center justify-center gap-2 rounded-lg ${colorClass} text-white px-5 py-2.5 sm:px-6 sm:py-3 font-heading font-semibold text-sm sm:text-base tracking-wider hover:opacity-90 transition-opacity ${className}`}
    >
      <InstagramIcon className="w-5 h-5" />
      {label}
    </button>
  );
}
