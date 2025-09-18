import { useContext, useRef, useEffect, useState } from "react";
import search from "@/assets/search.svg";
import close from "@/assets/x.svg";
import { SearchContext } from "@/context/SearchContext";

const Input = () => {
  const { searchQuery, setSearchQuery } = useContext(SearchContext)!;
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(e: PointerEvent) {
      if (!wrapperRef.current) return;
      if (!wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  return (
    <div
      ref={wrapperRef}
      className={`
        transition-all duration-200 ease-in-out
        flex items-center
        ${open ? "z-50" : "z-10"}
      `}
    >
      {open ? (
        <div className="flex items-center w-full md:w-auto">
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setOpen(false);
            }}
            className="w-full h-8 md:w-80 lg:w-[420px] transition-all duration-200 px-4 py-2 border border-gray-200 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
            aria-label="Search posts"
          />
          <button
            aria-label="Close search"
            onClick={() => setOpen(false)}
            className="ml-2 p-2 rounded-full hover:bg-gray-100"
            title="Close"
          >
            <img src={close} alt="" />
          </button>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="p-2 rounded-full hover:bg-gray-100"
          aria-label="Open search"
        >
          <img src={search} alt="Search" className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};

export default Input;
