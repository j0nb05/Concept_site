import Link from "next/link";
import { projects } from "@/config/projects.config";
import { FolderOpen, Layout } from "lucide-react";

export default function ProjectsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Browse mockups and leave feedback
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group block rounded-xl border bg-card p-5 hover:border-primary/30 hover:shadow-md transition-all"
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <FolderOpen className="w-5 h-5 text-primary" />
              </div>
              <div className="min-w-0">
                <h2 className="font-medium text-sm group-hover:text-primary transition-colors">
                  {project.name}
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                  <Layout className="w-3 h-3" />
                  {project.mockups.length} mockup
                  {project.mockups.length !== 1 ? "s" : ""}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
