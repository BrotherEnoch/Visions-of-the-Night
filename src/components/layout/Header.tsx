// src/components/layout/Header.tsx
"use client";

import { Button } from "@/components/common/Button";
import { Moon, Sun, Menu } from "lucide-react";
import { useTheme } from "next-themes";
import { useState } from "react";

export const Header = () => {
  const { theme, setTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-gray-800 bg-gray-900/95 backdrop-blur-xl">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Visions of the Night
          </h1>
          <nav className="hidden md:flex gap-6">
            <a href="/dreams" className="text-gray-300 hover:text-white transition">Dreams</a>
            <a href="/history" className="text-gray-300 hover:text-white transition">History</a>
            <a href="/symbols" className="text-gray-300 hover:text-white transition">Symbols</a>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </Button>
          <Button asChild>
            <a href="/auth/login">Sign In</a>
          </Button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-400 hover:text-white"
          >
            <Menu size={24} />
          </button>
        </div>
      </div>
    </header>
  );
};