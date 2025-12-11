// src/utils/formatters.ts
export const formatVerseReference = (book: string, chapter: number, verse: number, endVerse?: number) => {
  return endVerse ? `${book} ${chapter}:${verse}-${endVerse}` : `${book} ${chapter}:${verse}`;
};

export const formatInterpretationType = (type: string) => {
  return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase();
};

export const formatFileSize = (bytes: number) => {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};

export const pluralize = (count: number, noun: string, suffix = "s") => {
  return `${count} ${noun}${count !== 1 ? suffix : ""}`;
};