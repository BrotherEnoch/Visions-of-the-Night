// src/pages/DreamHistory.tsx
import { DreamList } from "@/components/dream/DreamList";
import { Timeline } from "@/components/history/Timeline";
import { ExportButton } from "@/components/history/ExportButton";
import { Layout } from "@/components/layout/Layout";

const mockHistory = [
  { id: "1", title: "Flying Dream", createdAt: "2025-12-09T03:00:00Z" },
  { id: "2", title: "Water Rising", createdAt: "2025-12-08T02:15:00Z" },
];

export default function DreamHistory() {
  return (
    <Layout>
      <div className="space-y-12">
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-bold">Dream History</h1>
          <ExportButton />
        </div>

        <section>
          <h2 className="text-3xl font-bold mb-6">Timeline</h2>
          <Timeline dreams={mockHistory} />
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-6">All Dreams</h2>
          <DreamList dreams={mockHistory.map(d => ({ ...d, description: "..." }))} onDreamClick={() => {}} />
        </section>
      </div>
    </Layout>
  );
}