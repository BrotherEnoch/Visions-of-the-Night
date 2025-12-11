// src/hooks/useVoiceRecorder.ts
import { useState } from "react";

export const useVoiceRecorder = () => {
  const [recording, setRecording] = useState(false);
  const [audioURL, setAudioURL] = useState<string | null>(null);

  const startRecording = () => {
    setRecording(true);
    // Real MediaRecorder logic here
    setTimeout(() => {
      setRecording(false);
      setAudioURL("recorded-audio.webm");
    }, 10000);
  };

  const stopRecording = () => {
    setRecording(false);
  };

  return { recording, audioURL, startRecording, stopRecording };
};
