"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  { href: "/", icon: "⌂", label: "Dashboard" },
  { href: "/about-react", icon: "○", label: "About React" },
  { href: "/about", icon: "◎", label: "About AI" },
];

const projectItems = [
  { href: "/projects/otagiri", number: "01", label: "Otagiri" },
  { href: "/projects/furukawa", number: "02", label: "Furukawa" },
  { href: "/projects/saito", number: "03", label: "Saito" },
  { href: "/projects/go", number: "04", label: "Go" },
  { href: "/projects/fuku", number: "05", label: "Fuku" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <nav aria-label="メインナビゲーション">
        <p className="nav-label">MENU</p>
        {menuItems.map((item) => (
          <Link
            href={item.href}
            className={`nav-link ${pathname === item.href ? "is-active" : ""}`}
            key={item.href}
          >
            <span className="nav-icon" aria-hidden="true">
              {item.icon}
            </span>
            <span>{item.label}</span>
          </Link>
        ))}
        <p className="nav-label projects-label">PROJECTS</p>
        {projectItems.map((item) => (
          <Link
            href={item.href}
            className={`nav-link ${pathname === item.href ? "is-active" : ""}`}
            key={item.href}
          >
            <span className="nav-icon nav-number" aria-hidden="true">
              {item.number}
            </span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
      <p className="sidebar-footer">© 2026 Creative Hub</p>
    </aside>
  );
}
