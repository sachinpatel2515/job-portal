
import {
  BriefcaseBusiness,
  Building2,
  Bookmark,
  UserRoundPlus,
  LogIn,
  Info,
} from "lucide-react";

export const recoveryLinks = [
  {
    id: "jobs",
    icon: BriefcaseBusiness,
    title: "Find Jobs",
    description:
      "Browse job opportunities and discover roles that match your skills.",
    link: "/jobs",
    theme: "blue",
  },

  {
    id: "companies",
    icon: Building2,
    title: "Companies",
    description:
      "Explore company profiles, industries and available sample positions.",
    link: "/companies",
    theme: "purple",
  },

  {
    id: "saved-jobs",
    icon: Bookmark,
    title: "Saved Jobs",
    description:
      "Revisit your bookmarked job opportunities in one place.",
    link: "/saved-jobs",
    theme: "emerald",
  },

  {
    id: "register",
    icon: UserRoundPlus,
    title: "Create Account",
    description:
      "Explore our job seeker and employer registration interfaces.",
    link: "/register",
    theme: "orange",
  },

  {
    id: "login",
    icon: LogIn,
    title: "Sign In",
    description:
      "Return to the JobPortal account login interface.",
    link: "/login",
    theme: "cyan",
  },

  {
    id: "about",
    icon: Info,
    title: "About Us",
    description:
      "Discover our story, mission, values and development journey.",
    link: "/about",
    theme: "pink",
  },
];

export const popularSearches = [
  "Java Developer",
  "React Developer",
  "Python Developer",
  "Internship",
  "Full Stack Developer",
];
