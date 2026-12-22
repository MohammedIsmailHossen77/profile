"use client";
import { useRef } from "react";
const links = [
  ["about", "About"],
  ["expertise", "Capabilities"],
  ["experience", "Experience"],
  ["leadership", "Leadership"],
  ["education", "Education"],
  ["training", "Training"],
  ["gallery", "Photo journal"],
  ["contact", "Contact"],
] as const;
export default function MobileMenu() {
  const menu = useRef<HTMLDetailsElement>(null);
  return (
    <details
      className="mobile-menu"
      ref={menu}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menu.current) {
          menu.current.open = false;
          menu.current.querySelector("summary")?.focus();
        }
      }}
    >
      <summary>
        Menu <span aria-hidden="true">＋</span>
      </summary>
      <nav aria-label="Mobile navigation">
        {links.map(([id, label]) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={() => {
              if (menu.current) menu.current.open = false;
              document.getElementById(id)?.focus({ preventScroll: true });
            }}
          >
            {label}
            <span aria-hidden="true">↗</span>
          </a>
        ))}
      </nav>
    </details>
  );
}
