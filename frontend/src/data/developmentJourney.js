
import {
  Settings,
  Layers3,
  House,
  PanelsTopLeft,
  Database,
  ShieldCheck,
  Network,
  LayoutDashboard,
  Rocket,
} from "lucide-react";

export const developmentJourney = [
  {
    id: 1,
    icon: Settings,
    title: "Project Foundation",
    description:
      "Established the project architecture, GitHub repository, development environment and initial Spring Boot backend setup.",

    highlights: [
      "Project architecture",
      "GitHub and Codespaces",
      "Initial backend setup",
    ],

    status: "completed",
  },

  {
    id: 2,
    icon: Layers3,
    title: "Frontend Foundation",
    description:
      "Created a scalable React frontend with Tailwind CSS, reusable components and client-side routing.",

    highlights: [
      "React and Vite",
      "Tailwind CSS",
      "Reusable components",
    ],

    status: "completed",
  },

  {
    id: 3,
    icon: House,
    title: "Homepage Development",
    description:
      "Developed a responsive homepage introducing the platform, featured jobs, categories and career discovery tools.",

    highlights: [
      "Responsive homepage",
      "Featured jobs",
      "Job search interface",
    ],

    status: "completed",
  },

  {
    id: 4,
    icon: PanelsTopLeft,
    title: "Frontend Pages",
    description:
      "Developing dedicated pages for job listings, company profiles, registration and the overall platform experience.",

    highlights: [
      "Job and company discovery",
      "Authentication interfaces",
      "About Us and error pages",
    ],

    status: "in-progress",
  },

  {
    id: 5,
    icon: Database,
    title: "Backend Development",
    description:
      "Expand the Spring Boot backend with REST APIs, database models and business logic for platform operations.",

    highlights: [
      "REST API development",
      "Database management",
      "Business logic",
    ],

    status: "upcoming",
  },

  {
    id: 6,
    icon: ShieldCheck,
    title: "Authentication & Security",
    description:
      "Implement secure account registration, authentication, authorization and role-based access control.",

    highlights: [
      "Secure authentication",
      "Role-based authorization",
      "Account protection",
    ],

    status: "upcoming",
  },

  {
    id: 7,
    icon: Network,
    title: "Full-Stack Integration",
    description:
      "Connect the React frontend with backend services to support dynamic data and real platform operations.",

    highlights: [
      "Frontend and API integration",
      "Dynamic job listings",
      "Application workflows",
    ],

    status: "upcoming",
  },

  {
    id: 8,
    icon: LayoutDashboard,
    title: "User Dashboards",
    description:
      "Develop personalized dashboard experiences for job seekers, employers and platform administration.",

    highlights: [
      "Job seeker dashboard",
      "Employer dashboard",
      "Administration tools",
    ],

    status: "upcoming",
  },

  {
    id: 9,
    icon: Rocket,
    title: "Testing & Deployment",
    description:
      "Perform comprehensive testing, security reviews and performance optimization before production deployment.",

    highlights: [
      "Application testing",
      "Performance optimization",
      "Production deployment",
    ],

    status: "upcoming",
  },
];
