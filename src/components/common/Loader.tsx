// src/components/common/Loader.tsx
export const Loader = ({ size = "md", text }: { size?: "sm" | "md" | "lg"; text?: string }) => {
  const sizeClass = size === "sm" ? "w-8 h-8" : size === "lg" ? "w-20 h-20" : "w-12 h-12";

  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className={cn("animate-spin rounded-full border-4 border-gray-700 border-t-purple-500", sizeClass)} />
      {text && <p className="text-gray-400 animate-pulse">{text}</p>}
    </div>
  );
};