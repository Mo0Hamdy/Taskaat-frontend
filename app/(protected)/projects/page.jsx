"use client";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { fetchProjects } from "@/lib/features/ProjectSlice";
import { useRouter } from "next/navigation";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";

export default function ProjectsPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const {
    items: projects,
    isLoading,
    error,
  } = useAppSelector((state) => state.projects);
  const { user } = useAppSelector((state) => state.user);

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <CircularProgress />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8">
        <Alert severity="error">{error}</Alert>
      </div>
    );
  }

  const ownedProjects = projects.filter((p) => p.owner._id === user._id);
  const memberProjects = projects.filter((p) => p.owner._id !== user._id);

  return (
    <div className="p-8 bg-background w-full h-screen">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-semibold text-text-primary">Your projects</h1>
        <button
          onClick={() => router.push("/projects/new")}
          className="cursor-pointer bg-primary font-semibold text-white hover:bg-primary-hover rounded-md px-4 py-2 hover:scale-105 transition-all duration-300"
        >
          + Create project
        </button>
      </div>
      <div className="flex gap-10 flex-col md:flex-row md:justify-center items-center">
        <ProjectSection
          title="Owned by you"
          projects={ownedProjects}
          emptyText="You haven't created any projects yet."
          router={router}
        />

        <ProjectSection
          title="You're a member"
          projects={memberProjects}
          emptyText="No shared projects yet."
          router={router}
        />
      </div>
    </div>
  );
}

function ProjectSection({ title, projects, emptyText, router }) {
  return (
    <div className="bg-surface w-96 rounded-xl p-5">
      <p className="text-xs uppercase font-bold tracking-wide text-text-primary mb-3">
        {title}
      </p>
      {projects.length === 0 ? (
        <p className="text-sm text-text-secondary font-bold">{emptyText}</p>
      ) : (
        <div className="flex flex-wrap gap-6">
          {projects.map((project) => (
            <div
              key={project._id}
              onClick={() => router.push(`/projects/${project._id}`)}
              className="border border-border bg-[#91327c] w-40 rounded-xl p-4 cursor-pointer hover:shadow-md transition-all duration-200"
            >
              <p className="font-medium mb-1 text-text-secondary">{project.title}</p>
              <p className="text-sm text-text-secondary mb-2">
                {project.members.length} members
              </p>
              <span className="text-xs bg-gray-100 text-text-secondary rounded-md px-2 py-1">
                {project.owner._id === project.currentUserId
                  ? "Owner"
                  : "Member"}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
