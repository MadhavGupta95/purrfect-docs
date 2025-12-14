export default function Loading() {
  return (
    <div className="flex items-center justify-center">
      <div className="w-3 h-3 bg-pink-300 rounded-full animate-ping"></div>
      <div className="w-2 h-2 bg-pink-400 rounded-full mx-1 animate-pulse"></div>
      <div className="w-3 h-3 bg-pink-300 rounded-full animate-ping"></div>
    </div>
  );
}
