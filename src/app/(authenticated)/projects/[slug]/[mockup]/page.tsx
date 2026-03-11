import Link from "next/link";
import { notFound } from "next/navigation";
import { getMockup } from "@/config/projects.config";
import { ArrowLeft } from "lucide-react";
import { MockupViewer } from "@/components/mockups/MockupViewer";

export default async function MockupPage({
  params,
}: {
  params: Promise<{ slug: string; mockup: string }>;
}) {
  const { slug, mockup: mockupSlug } = await params;
  const result = getMockup(slug, mockupSlug);
  if (!result) notFound();

  const { project, mockup } = result;
  const mockupUrl = `/mockups/${slug}/${mockup.filename}`;

  return (
    <div className="flex flex-col h-[calc(100vh-7rem)]">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Link
            href={`/projects/${slug}`}
            className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-3 h-3" />
            {project.name}
          </Link>
          <span className="text-muted-foreground text-xs">/</span>
          <h1 className="text-sm font-medium">{mockup.title}</h1>
        </div>
      </div>

      <MockupViewer
        mockupUrl={mockupUrl}
        projectSlug={slug}
        mockupSlug={mockupSlug}
      />
    </div>
  );
}
