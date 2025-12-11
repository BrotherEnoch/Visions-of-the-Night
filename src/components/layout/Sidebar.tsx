// src/components/layout/Sidebar.tsx
"use client";

import { Home, BookOpen, History, Settings, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

const navItems = [
  { icon: Home, label: "Dashboard", href: "/dashboard" },
  { icon: BookOpen, label: "Record Dream", href: "/dreams/new" },
  { icon: History, label: "Dream History", href: "/history" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

export const Sidebar = () => {
  const router = useRouter();

  return (
    <aside className="hidden lg:block fixed left-0 top-0 h-full w-64 border-r border-gray-800 bg-gray-900/95 backdrop-blur-xl pt-20">
      <nav className="px-6 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.href}
            onClick={() => router.push(item.href)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-300 hover:bg-purple-900/30 hover:text-white transition"
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </button>
        ))}
        <div className="pt-8 border-t border-gray-800 mt-8">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-900/20 transition">
            <LogOut size={20} />
            <span>Sign Out</span>
          </button>
        </div>
      </nav>
    </aside>
  );
};