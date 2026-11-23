"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";

/**
 * Pages whose content moves sideways as you scroll (the home page's walk
 * down the production line). Going back to the start there means going
 * left, so the arrow points left instead of up.
 */
const HORIZONTAL_PAGES = new Set(["/"]);

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();
  const horizontal = HORIZONTAL_PAGES.has(pathname);
  const label = horizontal ? "Back to start" : "Scroll to top";

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 100) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {visible && (
        <button
          onClick={scrollToTop}
          aria-label={label}
          title={label}
          className="
            fixed bottom-6 right-6 z-[9999]
            bg-[#ffb600] text-white
            w-14 h-14 rounded-2xl
            shadow-xl flex items-center justify-center
            transition-all duration-300
            hover:scale-110 active:scale-95 hover:cursor-pointer
          "
        >
          <Image
            src="/svg/Icon.svg"
            width={28}
            height={28}
            alt=""
            aria-hidden
            className={horizontal ? "-rotate-90" : undefined}
          />
        </button>
      )}
    </>
  );
}
