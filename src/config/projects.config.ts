export interface MockupConfig {
  slug: string;
  filename: string;
  title: string;
  description?: string;
  tags?: string[];
}

export interface ProjectConfig {
  slug: string;
  name: string;
  description: string;
  mockups: MockupConfig[];
}

export const projects: ProjectConfig[] = [
  {
    slug: "streak-tracker",
    name: "Streak Tracker",
    description: "Gamified habit tracking app with animations and data viz",
    mockups: [
      {
        slug: "layout-options",
        filename: "layout-options.html",
        title: "Layout Options",
        tags: ["layout", "comparison"],
      },
      {
        slug: "personal-hierarchy",
        filename: "personal-hierarchy-mockup.html",
        title: "Personal Hierarchy",
        tags: ["dashboard"],
      },
      {
        slug: "populated-personal",
        filename: "populated-personal-mockup.html",
        title: "Populated Personal View",
        tags: ["dashboard", "populated"],
      },
      {
        slug: "shaft-animation",
        filename: "shaft-animation-mockup.html",
        title: "Shaft Animation",
        tags: ["animation", "prototype"],
      },
      {
        slug: "trend-preview",
        filename: "trend-preview.html",
        title: "Trend Preview",
        tags: ["data-viz", "trends"],
      },
      {
        slug: "view-toggle",
        filename: "view-toggle-mockup.html",
        title: "View Toggle",
        tags: ["ui", "toggle"],
      },
      {
        slug: "full-app",
        filename: "full-app.html",
        title: "Full App",
        description: "Complete working app prototype",
        tags: ["full-app", "interactive"],
      },
    ],
  },
  {
    slug: "space-explorer-vr",
    name: "Space Explorer VR",
    description: "Browser-based 3D space exploration with Three.js",
    mockups: [
      {
        slug: "main-explorer",
        filename: "main-explorer.html",
        title: "Main Explorer",
        description: "Full 3D space exploration experience",
        tags: ["3d", "interactive"],
      },
      {
        slug: "app-version",
        filename: "app-version.html",
        title: "App Version",
        description: "Alternative app layout",
        tags: ["3d", "variant"],
      },
    ],
  },
  {
    slug: "supplescan",
    name: "SuppleScan",
    description:
      "Supplement tracking and discovery platform — 17 design concepts exploring different aesthetics",
    mockups: [
      {
        slug: "concept-1-dark-glassmorphism",
        filename: "concept-1-dark-glassmorphism.html",
        title: "Dark Glassmorphism",
        tags: ["dark", "series-1"],
      },
      {
        slug: "concept-2-light-health",
        filename: "concept-2-light-health.html",
        title: "Light Health",
        tags: ["light", "series-2"],
      },
      {
        slug: "concept-2a-personal-home",
        filename: "concept-2a-personal-home.html",
        title: "Personal Home",
        tags: ["dashboard", "series-2"],
      },
      {
        slug: "concept-2b-supplement-detail",
        filename: "concept-2b-supplement-detail.html",
        title: "Supplement Detail",
        tags: ["detail", "series-2"],
      },
      {
        slug: "concept-2c-trends-journal",
        filename: "concept-2c-trends-journal.html",
        title: "Trends & Journal",
        tags: ["trends", "series-2"],
      },
      {
        slug: "concept-2d-community-discovery",
        filename: "concept-2d-community-discovery.html",
        title: "Community Discovery",
        tags: ["community", "series-2"],
      },
      {
        slug: "concept-3-analytical-neon",
        filename: "concept-3-analytical-neon.html",
        title: "Analytical Neon",
        tags: ["dark", "series-3"],
      },
      {
        slug: "concept-3a-editorial",
        filename: "concept-3a-editorial.html",
        title: "Editorial",
        tags: ["editorial", "series-3"],
      },
      {
        slug: "concept-3b-organic-wellness",
        filename: "concept-3b-organic-wellness.html",
        title: "Organic Wellness",
        tags: ["organic", "series-3"],
      },
      {
        slug: "concept-3c-precision-craft",
        filename: "concept-3c-precision-craft.html",
        title: "Precision Craft",
        tags: ["minimal", "series-3"],
      },
      {
        slug: "concept-4a-ambient-2027",
        filename: "concept-4a-ambient-2027.html",
        title: "Ambient 2027",
        tags: ["futuristic", "series-4"],
      },
      {
        slug: "concept-4b-conversational-2028",
        filename: "concept-4b-conversational-2028.html",
        title: "Conversational 2028",
        tags: ["futuristic", "series-4"],
      },
      {
        slug: "concept-4c-biological-2030",
        filename: "concept-4c-biological-2030.html",
        title: "Biological 2030",
        tags: ["futuristic", "series-4"],
      },
      {
        slug: "concept-5a-architectural",
        filename: "concept-5a-architectural.html",
        title: "Architectural",
        tags: ["minimal", "series-5"],
      },
      {
        slug: "concept-5b-soft-clinical",
        filename: "concept-5b-soft-clinical.html",
        title: "Soft Clinical",
        tags: ["clinical", "series-5"],
      },
      {
        slug: "concept-5c-material-tactile",
        filename: "concept-5c-material-tactile.html",
        title: "Material Tactile",
        tags: ["material", "series-5"],
      },
      {
        slug: "concept-5d-japanese-minimal",
        filename: "concept-5d-japanese-minimal.html",
        title: "Japanese Minimal",
        tags: ["minimal", "series-5"],
      },
    ],
  },
];

export function getProject(slug: string): ProjectConfig | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getMockup(
  projectSlug: string,
  mockupSlug: string
): { project: ProjectConfig; mockup: MockupConfig } | undefined {
  const project = getProject(projectSlug);
  if (!project) return undefined;
  const mockup = project.mockups.find((m) => m.slug === mockupSlug);
  if (!mockup) return undefined;
  return { project, mockup };
}
