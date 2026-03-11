import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject } from "@/config/projects.config";
import { ArrowLeft, ExternalLink } from "lucide-react";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <div>
      <Link
        href="/projects"
        className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors mb-6"
      >
        <ArrowLeft className="w-3 h-3" />
        All Projects
      </Link>

      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">
          {project.name}
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          {project.description}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {project.mockups.map((mockup) => (
          <Link
            key={mockup.slug}
            href={`/projects/${slug}/${mockup.slug}`}
            className="group block rounded-xl border bg-card overflow-hidden hover:border-primary/30 hover:shadow-md transition-all"
          >
            {/* Preview thumbnail - renders a small iframe preview */}
            <div className="aspect-[16/10] bg-muted relative overflow-hidden">
              <iframe
                src={`/mockups/${slug}/${mockup.filename}`}
                className="w-[200%] h-[200%] origin-top-left scale-50 pointer-events-none"
                tabIndex={-1}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-card/20" />
            </div>

            <div className="p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-medium text-sm group-hover:text-primary transition-colors">
                  {mockup.title}
                </h3>
                <ExternalLink className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              {mockup.description && (
                <p className="text-xs text-muted-foreground mt-1">
                  {mockup.description}
                </p>
              )}
              {mockup.tags && mockup.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {mockup.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-1.5 py-0.5 text-[10px] rounded-md bg-secondary text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
