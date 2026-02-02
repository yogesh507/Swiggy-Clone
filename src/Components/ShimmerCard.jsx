export default function ShimmerCard() {
  return (
    <div className="animate-pulse cursor-pointer">
      <div className="w-full h-[250px] bg-gray-300 rounded-2xl"></div>

      <div className="mt-3 space-y-3">
        <div className="h-6 bg-gray-300 rounded w-3/4"></div>
        <div className="h-5 bg-gray-300 rounded w-1/2"></div>
        <div className="h-5 bg-gray-200 rounded w-full"></div>
        <div className="h-5 bg-gray-200 rounded w-2/3"></div>
      </div>
    </div>
  );
}
