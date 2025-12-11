// src/pages/Help.tsx
import { Layout } from "@/components/layout/Layout";
import { Card } from "@/components/common/Card";

export default function Help() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-12">
        <h1 className="text-5xl font-bold text-center">Help & FAQ</h1>
        
        <Card className="p-8">
          <h2 className="text-2xl font-bold mb-4">How does interpretation work?</h2>
          <p className="text-gray-300">
            Our AI combines biblical symbolism, psychological insight, and spiritual discernment to provide balanced interpretations. 
            Every dream is unique — we pray over the process.
          </p>
        </Card>

        <Card className="p-8">
          <h2 className="text-2xl font-bold mb-4">Are my dreams private?</h2>
          <p className="text-gray-300">
            Yes — completely. Your dreams are end-to-end encrypted and never shared or used for training without explicit consent.
          </p>
        </Card>

        <Card className="p-8">
          <h2 className="text-2xl font-bold mb-4">Contact</h2>
          <p className="text-gray-300">
            Email: support@visionsofthenight.app
          </p>
        </Card>
      </div>
    </Layout>
  );
}