"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Dna, Megaphone, Camera, Users, Activity, Settings, Zap } from "lucide-react";

const nav = [
  {
    id: "bdna",
    label: "Business DNA",
    icon: Dna,
    href: "/brand",
    children: [
      { label: "Overview", href: "/brand" },
      { label: "Campaigns", href: "/campaigns" },
      { label: "Creative Studio", href: "/studio" },
    ],
  },
  {
    id: "audience",
    label: "Audience Lab",
    icon: Users,
    href: "/audience",
    isNew: true,
    children: [
      { label: "Personas", href: "/audience" },
      { label: "Simulations", href: "/simulations" },
    ],
  },
  {
    id: "settings",
    label: "Settings",
    icon: Settings,
    href: "/settings",
  },
];

export function Sidebar() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <aside className="fixed left-0 top-0 h-full w-64 flex flex-col z-30" style={{ background: "#111111" }}>
      {/* Logo */}
      <div className="px-4 py-4 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "#c8d96a" }}>
            <Zap className="w-3.5 h-3.5" style={{ color: "#111" }} />
          </div>
          <span className="text-sm font-semibold" style={{ color: "#c8d96a", fontFamily: "var(--font-inter)" }}>
            MarketStudio
          </span>
          <span
            className="text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded"
            style={{ background: "#2a2a2a", color: "#888" }}
          >
            Beta
          </span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-4 space-y-0.5 overflow-y-auto">
        {nav.map((item) => {
          const Icon = item.icon;
          const sectionActive = isActive(item.href) || item.children?.some((c) => isActive(c.href));

          return (
            <div key={item.id}>
              {/* Section header */}
              <Link
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-150 w-full",
                  sectionActive && !item.children
                    ? "text-[#111] font-semibold"
                    : "text-white/70 hover:text-white hover:bg-white/5"
                )}
                style={sectionActive && !item.children ? { background: "#c8d96a" } : {}}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span className="flex-1">{item.label}</span>
                {item.isNew && (
                  <span
                    className="text-[8px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-full"
                    style={{ background: "#c8d96a22", color: "#c8d96a" }}
                  >
                    New
                  </span>
                )}
              </Link>

              {/* Sub-items */}
              {item.children && (
                <div className="ml-7 mt-0.5 space-y-0.5">
                  {item.children.map((child) => {
                    const childActive = isActive(child.href);
                    return (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={cn(
                          "flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-all duration-150",
                          childActive
                            ? "font-semibold"
                            : "text-white/50 hover:text-white hover:bg-white/5"
                        )}
                        style={childActive ? { background: "#c8d96a", color: "#111111" } : {}}
                      >
                        {child.label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className="px-4 py-3 border-t border-white/5">
        <p className="text-[10px]" style={{ color: "#444" }}>
          Prototype · Mock data only
        </p>
      </div>
    </aside>
  );
}
