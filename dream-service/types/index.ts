// dream-service/types/index.ts
export interface AuthenticatedRequest extends Request {
  user: {
    id: string;
    email: string;
    role: string;
  };
}

export type DreamStatus = 'PENDING' | 'PROCESSING' | 'INTERPRETED' | 'ARCHIVED';
export type InputMethod = 'TEXT' | 'VOICE' | 'SKETCH';
export type MediaType = 'AUDIO' | 'IMAGE' | 'SKETCH';