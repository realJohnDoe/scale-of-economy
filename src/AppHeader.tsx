import React from "react";
import Dropdown from "./Dropdown";
import type { OrderBy } from "./geometry";

interface AppHeaderProps {
  orderBy: OrderBy;
  setOrderBy: (
    value: OrderBy,
  ) => void;
}

const AppHeader: React.FC<AppHeaderProps> = ({ orderBy, setOrderBy }) => {
  return (
    <div>
      <div className="fixed top-[env(safe-area-inset-top)] right-[env(safe-area-inset-right)] bottom-[env(safe-area-inset-bottom)] left-[env(safe-area-inset-left)] z-10 pointer-events-none">
        <div className="relative w-full h-full">
          {/* Title */}
          <div className="absolute top-4 inset-x-0 z-10 flex justify-center">
            <div className="text-2xl font-bold w-96 text-center">
              How many people are...
            </div>
          </div>

          {/* Dropdown, with the home link below it, or in the corner in landscape */}
          <div className="absolute bottom-1 landscape:bottom-4 inset-x-0 flex flex-col items-center gap-1 z-10">
            <div className="pointer-events-auto">
              <Dropdown orderBy={orderBy} setOrderBy={setOrderBy} />
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 pointer-events-auto landscape:absolute landscape:right-4 landscape:bottom-0">
              <a href="https://realjohndoe.github.io/" className="hover:underline">
                by Johannes Döllinger
              </a>
              {" · "}
              <a
                href="https://github.com/realJohnDoe/scale-of-economy"
                className="hover:underline"
              >
                Source
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute left-1/2 -translate-x-1/2 top-[calc(4rem+env(safe-area-inset-top))] bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-0">
        <div className="w-[min(90vw,24rem)] landscape:w-80 h-full md:w-110 landscape:md:w-110 rounded-lg bg-gray-200 dark:bg-gray-800" />
      </div>
    </div>
  );
};

export default AppHeader;
