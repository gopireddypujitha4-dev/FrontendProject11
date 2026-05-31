import React from "react";

interface LoadingSkeletonProps {
  count?: number;
}

export const CourseSkeleton: React.FC<LoadingSkeletonProps> = ({
  count = 3,
}) => {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="rounded-xl p-6 bg-gradient-to-br from-dark-800 to-dark-900 border border-dark-700 animate-pulse"
        >
          <div className="w-12 h-12 bg-dark-700 rounded-lg mb-4" />
          <div className="h-4 bg-dark-700 rounded w-3/4 mb-4" />
          <div className="space-y-2">
            <div className="flex justify-between">
              <div className="h-3 bg-dark-700 rounded w-16" />
              <div className="h-3 bg-dark-700 rounded w-12" />
            </div>
            <div className="h-2 bg-dark-700 rounded-full w-full" />
          </div>
        </div>
      ))}
    </>
  );
};

export const HeroSkeleton: React.FC = () => (
  <div className="rounded-xl p-12 bg-gradient-to-br from-dark-800 to-dark-900 border border-dark-700 animate-pulse">
    <div className="h-10 bg-dark-700 rounded w-2/3 mb-4" />
    <div className="h-6 bg-dark-700 rounded w-1/2 mb-8" />
    <div className="flex gap-3">
      <div className="h-10 bg-dark-700 rounded w-1/3" />
      <div className="h-10 bg-dark-700 rounded w-1/3" />
    </div>
  </div>
);

export const ActivitySkeleton: React.FC = () => (
  <div className="rounded-xl p-8 bg-gradient-to-br from-dark-800 to-dark-900 border border-dark-700 animate-pulse">
    <div className="h-8 bg-dark-700 rounded w-1/3 mb-8" />
    <div className="flex items-end justify-between h-40 gap-3">
      {Array.from({ length: 7 }).map((_, i) => (
        <div key={i} className="flex-1">
          <div className="w-full h-full bg-dark-700 rounded-t-lg" />
          <div className="h-4 bg-dark-700 rounded mt-2" />
        </div>
      ))}
    </div>
  </div>
);
