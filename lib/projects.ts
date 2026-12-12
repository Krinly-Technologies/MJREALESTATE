// DEMONSTRATION PROJECT DATA — replace with verified inventory before launch.
// Every project here is clearly labeled as demo content; none of it should be
// presented as real availability until the owner supplies actual project
// details, pricing, approvals and photography.

export interface Plot {
  id: string;
  number: string;
  dimensions: string;
  areaSqft: number;
  price?: string;
  status: "available" | "reserved" | "sold";
}

export interface Project {
  slug: string;
  name: string;
  location: string;
  status: "Ongoing" | "Upcoming" | "Completed";
  startingPrice?: string;
  heroImage: string;
  gridX: number;
  gridY: number;
  summary: string;
  highlights: string[];
  plots: Plot[];
  isDemo: true;
}

export const PROJECTS: Project[] = [
  {
    slug: "mj-green-meadows",
    name: "MJ Green Meadows",
    location: "Chennai (demo location)",
    status: "Ongoing",
    startingPrice: "₹12L Onwards",
    heroImage: "/assets/aerial-residential-subdivision.jpg",
    gridX: 6,
    gridY: 4,
    summary:
      "A demonstration plotted-development listing used to show how project pages will look. Replace with verified project details before publishing.",
    highlights: ["DTCP demo layout", "Internal roads", "Landscaped avenues"],
    plots: [],
    isDemo: true,
  },
  {
    slug: "mj-royal-gardens",
    name: "MJ Royal Gardens",
    location: "Chennai (demo location)",
    status: "Upcoming",
    startingPrice: "₹15L Onwards",
    heroImage: "/assets/villa-pool-modern.jpg",
    gridX: 5,
    gridY: 5,
    summary:
      "A demonstration project entry showing the premium-villa layout treatment. Replace with verified project details before publishing.",
    highlights: ["Gated community (demo)", "Clubhouse (demo)", "24x7 security (demo)"],
    plots: [],
    isDemo: true,
  },
  {
    slug: "mj-divine-homes",
    name: "MJ Divine Homes",
    location: "Chennai (demo location)",
    status: "Ongoing",
    startingPrice: "₹18L Onwards",
    heroImage: "/assets/villa-modern-cubic.jpg",
    gridX: 7,
    gridY: 3,
    summary:
      "A demonstration project entry showing a compact villa-community layout. Replace with verified project details before publishing.",
    highlights: ["Corner plots (demo)", "Wide roads (demo)", "Near highway (demo)"],
    plots: [],
    isDemo: true,
  },
];

export function getProjectBySlug(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

// Generates a demo plot grid for the masterplan interaction. Dimensions and
// pricing are illustrative placeholders, not real inventory.
export function generateDemoPlots(project: Project): Plot[] {
  const plots: Plot[] = [];
  const statuses: Plot["status"][] = ["available", "available", "reserved", "sold"];
  let n = 1;
  for (let y = 0; y < project.gridY; y++) {
    for (let x = 0; x < project.gridX; x++) {
      const areaSqft = 1000 + ((x + y) % 4) * 200;
      plots.push({
        id: `${project.slug}-${n}`,
        number: `Plot ${String.fromCharCode(65 + y)}-${x + 1}`,
        dimensions: `${Math.round(Math.sqrt(areaSqft))}x${Math.round(
          areaSqft / Math.round(Math.sqrt(areaSqft))
        )} ft (demo)`,
        areaSqft,
        price: "Price on request",
        status: statuses[(x + y * 2) % statuses.length],
      });
      n++;
    }
  }
  return plots;
}
