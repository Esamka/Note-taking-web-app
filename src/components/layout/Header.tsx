import React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PlusCircle, Search } from "lucide-react";
import ThemeSwitcher from "@/components/layout/ThemeSwitcher";

interface Props {
  query: string;
  setQuery: (s: string) => void;
  onCreate: () => void;
}

const Header: React.FC<Props> = ({ query, setQuery, onCreate }) => {
  return (
    <header
      className="
        sticky top-0 z-10 mb-4 px-4 py-3 flex items-center justify-between
        rounded-lg shadow-sm transition-all duration-500
        bg-[#F9FAFB] text-[#111827]
        dark:bg-[#0F172A] dark:text-[#E2E8F0]
      "
    >
      {/* Create Note Button */}
      <div className="flex items-center gap-3">
        <Button
          onClick={onCreate}
          className="
            flex items-center gap-2 font-medium text-white px-4 py-2
            bg-gradient-to-r from-[#6366F1] to-[#4F46E5]
            dark:from-[#7C3AED] dark:to-[#6D28D9]
            hover:opacity-90 active:scale-[0.98]
            shadow-md dark:shadow-none transition-all duration-300
          "
        >
          <PlusCircle size={18} />
          Create New Note
        </Button>
      </div>

      <div className="flex items-center gap-3 w-1/3 justify-end">
        <div className="flex items-center gap-2 w-full">
          <Search size={16} className="text-gray-400" />
          <Input
            placeholder="Search notes..."
            value={query}
            onChange={(e) => setQuery((e.target as HTMLInputElement).value)}
            className="
              border-gray-300 dark:border-gray-600
              bg-white dark:bg-[#1E293B]
              text-gray-800 dark:text-gray-200
              placeholder-gray-400 dark:placeholder-gray-500
              transition-all duration-300
            "
          />
        </div>
        <ThemeSwitcher />
      </div>
    </header>
  );
};

export default Header;
