export default function Shimmer() {
  return (
    <div className="animate-pulse">
      <div className="bg-gray-700 h-48 w-full rounded-lg"></div>
      <div className="h-4 bg-gray-700 mt-3 rounded w-3/4"></div>
      <div className="h-3 bg-gray-700 mt-2 rounded w-1/2"></div>
    </div>
  );
}
