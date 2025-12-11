// src/components/settings/ProfileSettings.tsx
import { Input } from "@/components/common/Input";
import { Button } from "@/components/common/Button";

export const ProfileSettings = () => {
  return (
    <div className="space-y-6 max-w-2xl">
      <h2 className="text-2xl font-bold">Profile</h2>
      <Input label="Name" placeholder="John Doe" />
      <Input label="Email" type="email" placeholder="john@example.com" />
      <div className="flex items-center gap-4">
        <div className="w-24 h-24 bg-gray-700 rounded-full" />
        <Button variant="secondary">Change Avatar</Button>
      </div>
      <Button className="w-full">Save Changes</Button>
    </div>
  );
};