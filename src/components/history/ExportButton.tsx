// src/components/history/ExportButton.tsx
"use client";

import { Button } from "@/components/common/Button";

export const ExportButton = () => {
  const handleExport = async () => {
    try {
      const res = await fetch("http://localhost:4002/api/export", {
        method: "POST",
      });
      if (res.ok) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "my-dream-journal.zip";
        a.click();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Button onClick={handleExport} size="lg">
      Export All Dreams
    </Button>
  );
};