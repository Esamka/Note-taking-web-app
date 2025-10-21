import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import {
  Home,
  Archive,
  Tag,
  Briefcase,
  Lightbulb,
  User,
  NotebookPen,
  Heart,
  Music,
  ShoppingBag,
  Calendar,
  BookOpen,
} from "lucide-react";

interface Props {
  tags: string[];
  selectedTag: string | null;
  onSelectTag?: (t: string | null) => void;
  onNavigate: (to: string) => void;
}

const Sidebar: React.FC<Props> = ({ tags }) => {
  const loc = useLocation();
  const navigate = useNavigate();

  const icons = [
    <Briefcase className="w-4 h-4" />,
    <User className="w-4 h-4" />,
    <Lightbulb className="w-4 h-4" />,
    <Heart className="w-4 h-4" />,
    <Music className="w-4 h-4" />,
    <ShoppingBag className="w-4 h-4" />,
    <Calendar className="w-4 h-4" />,
    <BookOpen className="w-4 h-4" />,
  ];

  return (
    <aside
      className="w-64 h-screen sticky top-0 p-5 flex flex-col shadow-sm
      bg-gradient-to-b from-sky-50 to-white 
      dark:from-[#1a1c1f] dark:to-[#141517] 
      border-r border-gray-200 dark:border-gray-700
      text-gray-700 dark:text-gray-200
      transition-colors duration-300"
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <NotebookPen className="w-6 h-6 text-indigo-500 dark:text-indigo-400" />
        <h1 className="text-lg font-semibold">Notes App</h1>
      </div>

      {/* Navigation */}
      <Card className="bg-white dark:bg-[#202124] border-none shadow-sm rounded-xl p-3 mb-6 transition-colors duration-300">
        <div className="flex flex-col gap-2">
          <button
            onClick={() => navigate("/")}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
              loc.pathname === "/"
                ? "bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-200 shadow-sm"
                : "hover:bg-indigo-50 dark:hover:bg-[#2a2c31] text-gray-600 dark:text-gray-300"
            }`}
          >
            <Home className="w-4 h-4" />
            All Notes
          </button>

          <button
            onClick={() => navigate("/archived")}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
              loc.pathname === "/archived"
                ? "bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-200 shadow-sm"
                : "hover:bg-indigo-50 dark:hover:bg-[#2a2c31] text-gray-600 dark:text-gray-300"
            }`}
          >
            <Archive className="w-4 h-4" />
            Archived
          </button>
        </div>
      </Card>

      {/* Tags */}
      <div className="mt-2">
        <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-3 flex items-center gap-2">
          <Tag className="w-4 h-4 text-indigo-400 dark:text-indigo-300" /> Tags
        </h3>

        <div className="flex flex-col gap-2">
          {tags.map((t, index) => {
            const tagRoute = `/tag/${t.toLowerCase()}`;
            const isActive = loc.pathname === tagRoute;
            const icon = icons[index % icons.length];

            return (
              <button
                key={t}
                onClick={() => navigate(tagRoute)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
                  isActive
                    ? "bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-200 shadow-sm"
                    : "hover:bg-indigo-50 dark:hover:bg-[#2a2c31] text-gray-600 dark:text-gray-300"
                }`}
              >
                {icon}
                {t}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
