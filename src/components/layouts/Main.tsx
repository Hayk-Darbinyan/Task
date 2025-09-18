import { useState } from "react";
import logo from "@/assets/logo.svg";
import Input from "../shared/Input";
import { useScrollNavigation } from "@/hooks/useScrollNavigation";
import burger from "@/assets/burger.svg";
import DesktopNavigation from "../shared/Navigation/DesktopNavigation";
import MobileNavigation from "../shared/Navigation/MobileNavigation";
import PostGrid from "../shared/PostGrid";

const Main = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { isMenuVisible, isMenuSticky } = useScrollNavigation({
    headerElementId: "main-header",
    hideThreshold: 200,
    stickyOffset: 0,
  });

  return (
    <>
      <header id="main-header" className="bg-white w-full">
        <div className="relative container mx-auto py-4 max-w-[1160px]">
          <div className="flex flex-wrap items-center justify-between">
            <div className="flex items-center flex-shrink-0">
              <button
                className="flex items-center md:hidden p-2 hover:bg-gray-100 rounded-lg"
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label="Open menu"
              >
                <img src={burger} alt="Menu" className="h-5 w-5" />
              </button>
            </div>

            <div
              className={`
                flex items-center justify-center flex-1
                transition-all duration-200
                ${
                  isMobileMenuOpen
                    ? "opacity-0 pointer-events-none"
                    : "opacity-100"
                }
              `}
            >
              <img src={logo} alt="Logo" className="h-8" />
            </div>

            <div className="flex items-center justify-end flex-shrink-0">
              <div className="w-auto md:w-auto">
                <Input />
              </div>
            </div>
          </div>
        </div>

        <hr className="text-[#E9E9E9]" />
      </header>

      <DesktopNavigation isSticky={isMenuSticky} isVisible={isMenuVisible} />

      <hr className="text-[#E9E9E9]" />

      {isMenuSticky && <div className="hidden md:block h-16" />}

      <MobileNavigation
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      <main className="min-h-[100vh] p-4 bg-white">
        <PostGrid />
      </main>
    </>
  );
};

export default Main;
