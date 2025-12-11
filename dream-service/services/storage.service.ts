// dream-service/services/storage.service.ts
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_KEY!
);

export const uploadDreamAudio = async (file: Express.Multer.File, dreamId: string) => {
  const filename = `${dreamId}/${Date.now()}-${file.originalname}`;
  
  const { data, error } = await supabase.storage
    .from('dream-media')
    .upload(filename, file.buffer, {
      contentType: file.mimetype,
    });

  if (error) throw error;

  const { data: { publicUrl } } = supabase.storage
    .from('dream-media')
    .getPublicUrl(filename);

  return { url: publicUrl, path: filename };
};