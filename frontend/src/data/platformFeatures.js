
import {
  UserRound,
  Building2,
  Search,
  SlidersHorizontal,
  Bookmark,
  FileText,
  LayoutDashboard,
} from "lucide-react";

export const audienceBenefits = [
  {
    id: "jobseekers",
    icon: UserRound,
    label: "BUILD YOUR CAREER",
    title: "For Job Seekers",
    description:
      "Explore career opportunities and discover companies that align with your professional goals.",

    benefits: [
      "Discover career opportunities",
      "Search and filter job listings",
      "Explore detailed company profiles",
      "Save interesting jobs for later",
      "Create your job seeker account when authentication launches",
    ],

    buttonText: "Explore Jobs",
    buttonLink: "/jobs",
    theme: "blue",
  },

  {
    id: "employers",
    icon: Building2,
    label: "BUILD YOUR TEAM",
    title: "For Employers",
    description:
      "Explore our developing recruitment platform, designed to help employers connect with potential talent.",

    benefits: [
      "Explore the employer registration interface",
      "Planned job posting and management tools",
      "Planned applicant management",
      "Future employer dashboard",
      "Future streamlined recruitment workflows",
    ],

    buttonText: "Join as Employer",
    buttonLink: "/register?role=employer",
    theme: "purple",
  },
];

export const platformFeatures = [
  {
    id: "smart-search",
    icon: Search,
    title: "Smart Job Search",
    description:
      "Discover sample job listings using keyword and location-based search.",
    status: "available",
    link: "/jobs",
  },

  {
    id: "advanced-filters",
    icon: SlidersHorizontal,
    title: "Advanced Filters",
    description:
      "Refine job listings by category, job type, experience, location and salary.",
    status: "available",
    link: "/jobs",
  },

  {
    id: "saved-jobs",
    icon: Bookmark,
    title: "Saved Jobs",
    description:
      "Bookmark interesting job listings and revisit them using your browser's local storage.",
    status: "available",
    link: "/saved-jobs",
  },

  {
    id: "company-discovery",
    icon: Building2,
    title: "Company Discovery",
    description:
      "Explore sample company profiles, industries, technologies and open positions.",
    status: "available",
    link: "/companies",
  },

  {
    id: "job-applications",
    icon: FileText,
    title: "Job Applications",
    description:
      "A planned application system to help job seekers submit and track their applications.",
    status: "planned",
    link: null,
  },

  {
    id: "user-dashboards",
    icon: LayoutDashboard,
    title: "User Dashboards",
    description:
      "Planned personalized dashboards for managing career activities and recruitment workflows.",
    status: "planned",
    link: null,
  },
];
