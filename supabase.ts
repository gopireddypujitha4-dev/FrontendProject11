import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Allow demo mode if credentials are missing
export const supabase = supabaseUrl && supabaseKey 
  ? createClient(supabaseUrl, supabaseKey)
  : null;

export type Course = {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
  created_at: string;
};

// Demo courses for when Supabase is not configured
const DEMO_COURSES: Course[] = [
  {
    id: "1",
    title: "Advanced React Patterns",
    progress: 75,
    icon_name: "Code",
    created_at: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Next.js Fundamentals",
    progress: 90,
    icon_name: "BookOpen",
    created_at: new Date().toISOString(),
  },
  {
    id: "3",
    title: "Database Design",
    progress: 60,
    icon_name: "Database",
    created_at: new Date().toISOString(),
  },
  {
    id: "4",
    title: "Java Full Stack",
    progress: 80,
    icon_name: "Laptop",
    created_at: new Date().toISOString(),
  },
  {
    id: "5",
    title: "Web Performance",
    progress: 70,
    icon_name: "Zap",
    created_at: new Date().toISOString(),
  },
  {
    id: "6",
    title: "System Design",
    progress: 55,
    icon_name: "Brain",
    created_at: new Date().toISOString(),
  },
];

export async function getCourses(): Promise<Course[]> {
  // If Supabase is not configured, return demo data
  if (!supabase) {
    console.log("📚 Using demo courses (Supabase not configured)");
    return DEMO_COURSES;
  }

  try {
    const { data, error } = await supabase
      .from("courses")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) {
      console.error("Error fetching courses:", error);
      // Fallback to demo data if fetch fails
      return DEMO_COURSES;
    }

    return data || DEMO_COURSES;
  } catch (error) {
    console.error("Error loading courses:", error);
    // Fallback to demo data on any error
    return DEMO_COURSES;
  }
}
