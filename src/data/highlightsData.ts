export type Highlight = {
  id: string;
  title: string;
  badge: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageFit?: "cover" | "contain";
  cardWidth?: number;
  link?: string;
};

/**
 * Real proof, each linked to the post announcing it. Entries without an image
 * render as the blueprint-grid placeholder card, so adding one is optional.
 */
export const highlightsData: Highlight[] = [
  {
    "id": "iet-grid-award",
    "title": "Second runner-up — Build With AI: DevOps Season 1",
    "badge": "Hackathon",
    "image": "",
    "imageWidth": 0,
    "imageHeight": 0,
    "link": "/projects/iet-grid"
  },
  {
    "id": "osci-2026",
    "title": "Rank #9 — Open Source Connect India 2026 (960 points)",
    "badge": "Open source",
    "image": "/certificates/community/osci-2026-top-10.jpg",
    "imageWidth": 800,
    "imageHeight": 800,
    "imageFit": "contain",
    "link": "/certificates/community/osci-2026-top-10.jpg"
  },
  {
    "id": "nasa-arset",
    "title": "Completed NASA ARSET Fundamentals of Remote Sensing",
    "badge": "Learning",
    "image": "",
    "imageWidth": 0,
    "imageHeight": 0,
    "link": "/certifications"
  },
  {
    "id": "ml-course-1",
    "title": "Completed Supervised Machine Learning: Regression and Classification",
    "badge": "Learning",
    "image": "",
    "imageWidth": 0,
    "imageHeight": 0,
    "link": "/certifications"
  },
  {
    "id": "sih-internal",
    "title": "Smart India Hackathon 2026 — university internal nomination",
    "badge": "Hackathon",
    "image": "",
    "imageWidth": 0,
    "imageHeight": 0,
    "link": "/projects/oasis"
  }
];

export type EventHighlight = {
  id: string;
  title: string;
  category: string;
  photos: { src: string; alt: string; caption?: string }[];
};

// Only owner-provided photographs belong here. Empty galleries are intentional.
export const eventHighlights: EventHighlight[] = [
  {
    "id": "hacktoberfest-2026",
    "title": "Hacktoberfest 2026",
    "category": "Open source & community",
    "photos": []
  },
  {
    "id": "shipathon-irl",
    "title": "Shipathon IRL",
    "category": "In-person event",
    "photos": []
  },
  {
    "id": "sih-2026",
    "title": "Smart India Hackathon 2026",
    "category": "University internal hackathon",
    "photos": []
  }
];
