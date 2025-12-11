// src/pages/Dashboard.tsx
import { DreamList } from "@/components/dream/DreamList";
import { Statistics } from "@/components/history/Statistics";
import { PatternView } from "@/components/history/PatternView";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/common/Button";
import Link from "next/link";

const mockDreams = [
  { id: "1", title: "Flying Over Mountains", description: "I was soaring high above snow-capped peaks...", createdAt: "2025-12-09T03:00:00Z", status: "interpreted" },
  { id: "2", title: "Flooded House", description: "Water rising fast inside my childhood home...", createdAt: "2025-12-08T02:15:00Z", status: "interpreted" },
];

export default function Dashboard() {
  return (
    <Layout>
      <div className="space-y-12">
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-bold">Welcome Back</h1>
          <Button asChild>
            <Link href="/new-dream">Record New Dream</Link>
          </Button>
        </div>

        <Statistics />

        <section>
          <h2 className="text-3xl font-bold mb-6">Recent Dreams</h2>
          <DreamList dreams={mockDreams} onDreamClick={(d) => console.log(d)} />
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-6">Your Patterns</h2>
          <PatternView />
        </section>
      </div>
    </Layout>
  );
}