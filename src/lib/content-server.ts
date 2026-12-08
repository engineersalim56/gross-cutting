import { connection } from "next/server";
import { getDb } from "@/lib/admin/db";
import { allJobs, allProjects } from "@/lib/admin/content";
import { jobs as seedJobs, type Job } from "@/config/jobs";
import { projects as seedProjects, type Project } from "@/config/projects";

// Public pages read the admin-managed content on every request (inside <Suspense>), so a save
// in the admin shows up at once. If the database cannot be read, the hard-coded content is shown.
export async function getProjects(): Promise<Project[]> {
  await connection();
  try {
    return allProjects(getDb());
  } catch (error) {
    console.error("content: projects fallback to seed", error);
    return seedProjects;
  }
}

export async function getJobs(): Promise<Job[]> {
  await connection();
  try {
    return allJobs(getDb());
  } catch (error) {
    console.error("content: jobs fallback to seed", error);
    return seedJobs;
  }
}
