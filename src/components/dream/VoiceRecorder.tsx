// src/components/dream/VoiceRecorder.tsx
"use client";

import { Button } from "@/components/common/Button";
import { Mic, Square } from "lucide-react";
import { useState } from "react";

export const VoiceRecorder = () => {
  const [recording, setRecording] = useState(false);
  const [audioURL, setAudioURL] = useState<string | null>(null);

  const startRecording = async () => {
    setRecording(true);
    // Real implementation would use MediaRecorder
    setTimeout(() => {
      setRecording(false);
      setAudioURL("fake-audio-url.mp3");
    }, 5000);
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-400">Or record your dream with voice</p>
      <div className="flex items-center gap-4">
        <Button
          variant={recording ? "danger" : "secondary"}
          size="lg"
          onClick={recording ? () => setRecording(false) : startRecording}
        >
          {recording ? <Square className="mr-2" /> : <Mic className="mr-2" />}
          {recording ? "Stop Recording" : "Start Voice Recording"}
        </Button>
        {recording && <p className="text-red-400 animate-pulse">Recording...</p>}
      </div>
      {audioURL && (
        <audio controls src={audioURL} className="w-full" />
      )}
    </div>
  );
};