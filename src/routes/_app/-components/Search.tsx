import {
  GoogleLogoIcon,
  OpenAiLogoIcon,
  YoutubeLogoIcon,
  GoogleChromeLogoIcon,
} from "@phosphor-icons/react";
import { useEffect } from "react";
const Search = () => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const input = document.querySelector(
          'input[placeholder="Search..."]',
        ) as HTMLInputElement | null;
        if (input) {
          input.focus();
        }
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);
  return (
    <div className="w-full max-w-xl group px-4 md:px-0">
      <div className="flex items-center gap-2 md:gap-3 bg-elevated/50 backdrop-blur-sm rounded-2xl px-3 md:px-4 py-3 border border-border-soft transition-all duration-300 ease-in-out focus-within:border-accent-red focus-within:ring-4 focus-within:ring-accent-red/10 ">
        <span className="text-lg md:text-xl font-mono text-accent-pink select-none">
          {">"}
        </span>
        <input
          type="text"
          className="bg-transparent text-fg-primary flex-1 outline-none placeholder:text-fg-muted text-sm md:text-base min-w-0"
          placeholder="Search..."
        />
        <div className="relative size-6 md:size-8 shrink-0">
          <GoogleLogoIcon
            size={24}
            weight="fill"
            className="absolute inset-0 md:w-8 md:h-8"
          />
          <OpenAiLogoIcon
            size={24}
            className="absolute inset-0 md:w-8 md:h-8"
          />
          <YoutubeLogoIcon
            size={24}
            className="absolute inset-0 md:w-8 md:h-8"
          />
          <GoogleChromeLogoIcon
            size={24}
            className="absolute inset-0 md:w-8 md:h-8"
          />
        </div>
        <kbd className="hidden sm:flex items-center justify-center gap-1 px-2 py-1  bg-soft border border-border-soft rounded-md shadow-sm text-[10px] font-sans font-medium text-fg-muted shrink-0">
          <span className="text-xs">⌘</span>K
        </kbd>
      </div>
    </div>
  );
};

export default Search;
