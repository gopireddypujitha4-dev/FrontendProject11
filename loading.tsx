import { HeroSkeleton, CourseSkeleton, ActivitySkeleton } from "@/components/SkeletonLoaders";

export default function Loading() {
  return (
    <div className="flex h-screen bg-dark-950 overflow-hidden">
      {/* Sidebar Skeleton */}
      <div className="hidden lg:block w-64 bg-dark-900 border-r border-dark-800 animate-pulse" />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="p-4 lg:p-8">
          {/* Header Skeleton */}
          <div className="mb-8 lg:mb-12 animate-pulse">
            <div className="h-12 bg-dark-800 rounded w-1/3 mb-2" />
            <div className="h-4 bg-dark-800 rounded w-1/4" />
          </div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Hero Tile */}
            <div className="lg:col-span-3">
              <HeroSkeleton />
            </div>

            {/* Course Cards */}
            <div className="lg:col-span-3">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <CourseSkeleton count={3} />
              </div>
            </div>

            {/* Activity Tile */}
            <div className="lg:col-span-3">
              <ActivitySkeleton />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
