// src/components/settings/Privacy.tsx
import { Button } from "@/components/common/Button";

export const Privacy = () => {
  return (
    <div className="space-y-8 max-w-3xl">
      <h2 className="text-3xl font-bold">Privacy & Data</h2>
      
      <Card className="p-8">
        <h3 className="text-xl font-bold mb-4">Your Dreams Are Sacred</h3>
        <p className="text-gray-300 mb-6">
          All dreams are end-to-end encrypted and private by default. 
          We never share your dreams with anyone — not even for training AI models.
        </p>
        <div className="space-y-4">
          <label className="flex items-center justify-between">
            <span>Make dreams public (for community)</span>
            <input type="checkbox" className="w-6 h-6 text-purple-500 rounded" />
          </label>
          <label className="flex items-center justify-between">
            <span>Allow anonymous use for AI improvement</span>
            <input type="checkbox" className="w-6 h-6 text-purple-500 rounded" />
          </label>
        </div>
      </Card>

      <div className="flex gap-4">
        <Button variant="danger">Delete All Dreams</Button>
        <Button variant="secondary">Export All Data</Button>
      </div>
    </div>
  );
};