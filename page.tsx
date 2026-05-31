import React, { Suspense } from "react";
import { Sidebar } from "@/components/Sidebar";
import { HeroTile } from "@/components/HeroTile";
import { CourseCard } from "@/components/CourseCard";
import { ActivityTile } from "@/components/ActivityTile";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { CourseSkeleton, HeroSkeleton, ActivitySkeleton } from "@/components/SkeletonLoaders";
import { DashboardClient } from "@/components/DashboardClient";
import { getCourses } from "@/lib/supabase";

async function CoursesContent() {
  try {
    const courses = await getCourses();

    if (!courses || courses.length === 0) {
      return (
        <div className="col-span-full text-center py-12">
          <p className="text-dark-400">No courses available yet. Check back soon!</p>
        </div>
      );
    }

    return (
      <>
        {courses.map((course, index) => (
          <CourseCard
            key={course.id}
            title={course.title}
            progress={course.progress}
            iconName={course.icon_name}
            index={index}
          />
        ))}
      </>
    );
  } catch (error) {
    console.error("Error loading courses:", error);
    return (
      <div className="col-span-full">
        <div className="rounded-xl p-6 bg-red-500/10 border border-red-500/30 text-red-400">
          Failed to load courses. Please check your Supabase connection.
        </div>
      </div>
    );
  }
}

export default function Dashboard() {
  return (
    <DashboardClient>
      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 auto-rows-max">
        {/* Hero Tile - Full Width */}
        <ErrorBoundary>
          <div className="lg:col-span-3">
            <Suspense fallback={<HeroSkeleton />}>
              <HeroTile />
            </Suspense>
          </div>
        </ErrorBoundary>

        {/* Course Cards */}
        <ErrorBoundary>
          <div className="lg:col-span-3">
            <Suspense fallback={<div className="grid grid-cols-1 lg:grid-cols-3 gap-6"><CourseSkeleton count={3} /></div>}>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <CoursesContent />
              </div>
            </Suspense>
          </div>
        </ErrorBoundary>

        {/* Activity Tile - Full Width */}
        <ErrorBoundary>
          <div className="lg:col-span-3">
            <Suspense fallback={<ActivitySkeleton />}>
              <ActivityTile />
            </Suspense>
          </div>
        </ErrorBoundary>
      </div>
    </DashboardClient>
  );
}
