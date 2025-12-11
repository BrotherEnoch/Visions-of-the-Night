// dream-service/models/DreamMedia.model.ts
export type DreamMediaCreateInput = {
  dreamId: string;
  type: 'AUDIO' | 'IMAGE' | 'SKETCH';
  url: string;
  filename: string;
  size?: number;
  duration?: number;
};