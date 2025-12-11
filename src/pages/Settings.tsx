// src/pages/Settings.tsx
import { ProfileSettings } from "@/components/settings/ProfileSettings";
import { Preferences } from "@/components/settings/Preferences";
import { Subscription } from "@/components/settings/Subscription";
import { Privacy } from "@/components/settings/Privacy";
import { Layout } from "@/components/layout/Layout";

export default function Settings() {
  return (
    <Layout>
      <h1 className="text-4xl font-bold mb-12">Settings</h1>
      <div className="space-y-16">
        <ProfileSettings />
        <Preferences />
        <Subscription />
        <Privacy />
      </div>
    </Layout>
  );
}