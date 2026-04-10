const SkeletonCard = () => {
  return (
    <div className="animate-pulse bg-gray-800 p-4 rounded-lg">
      <div className="bg-gray-700 h-64 w-full rounded-md mb-4"></div>
      <div className="bg-gray-700 h-4 w-3/4 rounded mb-2"></div>
      <div className="bg-gray-700 h-4 w-1/2 rounded"></div>
    </div>
  );
};

export default SkeletonCard;
