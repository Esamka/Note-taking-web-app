import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Home, Archive, Tag, X } from "lucide-react";
import { TAGS } from "@/constants/tags";

interface Props {
  onClose?: () => void;
}

const Sidebar: React.FC<Props> = ({ onClose }) => {
  const loc = useLocation();
  const navigate = useNavigate();

  const handleNav = (path: string) => {
    navigate(path);
    onClose?.();
  };

  return (
    <aside
      className="w-64 h-full p-5 flex flex-col shadow-sm
      bg-gradient-to-b from-sky-50 to-white dark:from-[#1a1c1f] dark:to-[#141517]
      border-r border-gray-200 dark:border-gray-700
      text-gray-700 dark:text-gray-200 transition-colors duration-300"
    >
      <div className="flex items-center justify-between mb-6 lg:mb-8">
        <div className="flex items-center gap-2">
          <Tag className="w-6 h-6 text-indigo-500 dark:text-indigo-400" />
          <h1 className="text-lg font-semibold">Notes App</h1>
        </div>
        <button
          onClick={onClose}
          className="lg:hidden text-gray-600 dark:text-gray-300"
        >
          <X size={20} />
        </button>
      </div>

      <Card className="bg-white dark:bg-[#202124] border-none shadow-sm rounded-xl p-3 mb-6">
        <div className="flex flex-col gap-2">
          <button
            onClick={() => handleNav("/")}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg ${
              loc.pathname === "/"
                ? "bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-200"
                : "hover:bg-indigo-50 dark:hover:bg-[#2a2c31]"
            }`}
          >
            <Home className="w-4 h-4" /> All Notes
          </button>
          <button
            onClick={() => handleNav("/archived")}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg ${
              loc.pathname === "/archived"
                ? "bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-200"
                : "hover:bg-indigo-50 dark:hover:bg-[#2a2c31]"
            }`}
          >
            <Archive className="w-4 h-4" /> Archived
          </button>
        </div>
      </Card>

      <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-3 flex items-center gap-1">
        <Tag size={14} /> Tags
      </h3>

      <div className="flex flex-col gap-2">
        {TAGS.map(({ name, icon: Icon, color }) => (
          <button
            key={name}
            onClick={() => handleNav(`/tag/${name.toLowerCase()}`)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg ${
              loc.pathname === `/tag/${name.toLowerCase()}`
                ? "bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-200"
                : "hover:bg-indigo-50 dark:hover:bg-[#2a2c31]"
            }`}
          >
            <Icon className={`w-4 h-4 ${color}`} />
            <span>{name}</span>
          </button>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
