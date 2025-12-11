// src/services/storage.service.ts
export const storageService = {
  uploadAudio: async (file: File) => {
    const formData = new FormData();
    formData.append("audio", file);
    const response = await fetch("http://localhost:4002/api/dreams/voice", {
      method: "POST",
      body: formData,
    });
    return response.json();
  },

  uploadImage: async (file: File) => {
    const formData = new FormData();
    formData.append("image", file);
    const response = await fetch("http://localhost:4002/api/upload/image", {
      method: "POST",
      body: formData,
    });
    return response.json();
  },
};