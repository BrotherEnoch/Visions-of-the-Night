// src/components/settings/Preferences.tsx
import { Button } from "@/components/common/Button";

export const Preferences = () => {
  return (
    <div className="space-y-8 max-w-2xl">
      <h2 className="text-2xl font-bold">Preferences</h2>
      
      <div className="space-y-6">
        <div>
          <label className="text-lg font-medium text-white">Bible Version</label>
          <select className="mt-2 w-full px-4 py-3 rounded-xl bg-gray-900/50 border border-gray-700 text-white">
            <option>NIV</option>
            <option>ESV</option>
            <option>KJV</option>
            <option>NASB</option>
          </select>
        </div>

        <div>
          <label className="text-lg font-medium text-white">Interpretation Style</label>
          <div className="mt-3 space-y-3">
            <label className="flex items-center gap-3">
              <input type="radio" name="style" className="w-5 h-5 text-purple-500" />
              <span>Balanced (Biblical + Psychological)</span>
            </label>
            <label className="flex items-center gap-3">
              <input type="radio" name="style" className="w-5 h-5 text-purple-500" />
              <span>Biblical Focus</span>
            </label>
            <label className="flex items-center gap-3">
              <input type="radio" name="style" className="w-5 h-5 text-purple-500" />
              <span>Prophetic Emphasis</span>
            </label>
          </div>
        </div>

        <Button className="w-full">Save Preferences</Button>
      </div>
    </div>
  );
};