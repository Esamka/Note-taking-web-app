// src/constants/tags.ts
import {
  Briefcase,
  User,
  BookOpen,
  Utensils,
  Lightbulb,
  GraduationCap,
} from "lucide-react";

export const TAGS = [
  { name: "Work", icon: Briefcase, color: "text-blue-500 dark:text-blue-400" },
  { name: "Personal", icon: User, color: "text-pink-500 dark:text-pink-400" },
  {
    name: "Reading",
    icon: BookOpen,
    color: "text-amber-500 dark:text-amber-400",
  },
  {
    name: "Cooking",
    icon: Utensils,
    color: "text-orange-500 dark:text-orange-400",
  },
  {
    name: "Ideas",
    icon: Lightbulb,
    color: "text-yellow-500 dark:text-yellow-400",
  },
  {
    name: "Study",
    icon: GraduationCap,
    color: "text-green-500 dark:text-green-400",
  },
];
