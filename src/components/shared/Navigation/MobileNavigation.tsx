import { useState } from "react";
import { menuItems } from "@/constants/menu";
import logo from "@/assets/logo.svg";
import close from "@/assets/x.svg";
import down from "@/assets/down.svg";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

const MobileNavigation: React.FC<MobileNavigationProps> = ({
  isOpen,
  onClose,
}) => {
  const [openSubmenu, setOpenSubmenu] = useState<number | null>(null);

  const toggleSubmenu = (index: number) => {
    setOpenSubmenu(openSubmenu === index ? null : index);
  };

  return (
    <>
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-transparent backdrop-brightness-75 z-40"
          onClick={onClose}
        />
      )}

      <div
        className={`
        md:hidden fixed top-0 left-0 h-full w-80 bg-white z-50 shadow-xl
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
      `}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <img src={logo} alt="Logo" className="h-8" />
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <img src={close} alt="Close" />
          </button>
        </div>

        <nav className="p-6">
          <ul className="space-y-0">
            {menuItems.map((item, index) => (
              <li key={index} className="menu-item">
                <div className="flex items-center gap-1.5 py-4 border-b border-[#E9E9E9]">
                  <a
                    className="font-medium leading-4 text-base text-[#000000]"
                    href="#"
                    onClick={(e) => {
                      if (!item.hasDropdown) {
                        onClose();
                      } else {
                        e.preventDefault();
                        toggleSubmenu(index);
                      }
                    }}
                  >
                    {item.title}
                  </a>
                  {item.hasDropdown && (
                    <button onClick={() => toggleSubmenu(index)}>
                      <img
                        src={down}
                        alt="Toggle Submenu"
                        className={`h-4 w-4 transition-transform duration-200 ${
                          openSubmenu === index ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>

                {item.submenu && openSubmenu === index && (
                  <div className="p-5 bg-gray-50">
                    <ul className="min-w-[133px] flex flex-col gap-2">
                      {item.submenu.map((subItem, subIndex) => (
                        <li key={subIndex}>
                          <div
                            className={`w-full flex items-center justify-between pb-2 ${
                              subIndex < item.submenu.length - 1
                                ? "border-b border-[#E9E9E9]"
                                : ""
                            }`}
                          >
                            <p
                              className="font-normal text-[0.813rem] text-[#000000] leading-[0.813rem] hover:text-[#969696] hover:ml-1 cursor-pointer"
                              onClick={onClose}
                            >
                              {subItem}
                            </p>
                            <img src={down} alt="" />
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
};

export default MobileNavigation;
