// src/pages/Home.tsx
import { Button } from "@/components/common/Button";
import { Layout } from "@/components/layout/Layout";
import Link from "next/link";

export default function Home() {
  return (
    <Layout showSidebar={false}>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-950/50 via-gray-950 to-indigo-950/50">
        <div className="text-center max-w-4xl px-8">
          <h1 className="text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
            Visions of the Night
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed">
            Where your dreams meet divine interpretation
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button size="lg" asChild>
              <Link href="/new-dream">Record Your First Dream</Link>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <Link href="/auth/register">Create Account</Link>
            </Button>
          </div>
          <p className="mt-16 text-gray-500 text-sm">
            "For God does speak—now one way, now another—though no one perceives it. In a dream, in a vision of the night..." — Job 33:14-15
          </p>
        </div>
      </div>
    </Layout>
  );
}