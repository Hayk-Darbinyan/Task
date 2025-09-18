import { menuItems } from "@/constants/menu";
import down from "@/assets/down.svg";
import "./navigation.css";

interface DesktopNavigationProps {
  isSticky: boolean;
  isVisible: boolean;
}

const DesktopNavigation: React.FC<DesktopNavigationProps> = ({
  isSticky,
  isVisible,
}) => {
  return (
    <div
      className={`
        hidden md:block w-full bg-white z-50
        ${isSticky ? "fixed top-0 left-0 right-0" : ""}
        transition-transform duration-300 ease-in-out
        ${isVisible ? "translate-y-0" : "-translate-y-full"}
      `}
    >
      <div className="max-w-[1160px] mx-auto">
        <nav className="bg-white max-w-[554px] mx-auto">
          <ul className="flex justify-center gap-6">
            {menuItems.map((item, index) => (
              <li
                key={index}
                className="menu-item relative flex items-center gap-1 py-4 group"
              >
                <a
                  className="font-medium leading-4 text-base text-[#000000]"
                  href="#"
                >
                  {item.title}
                </a>
                {item.hasDropdown && (
                  <>
                    <img src={down} alt="Dropdown" />
                    {item.submenu && (
                      <div className="submenu p-5">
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
                                <p className="font-normal text-[0.813rem] text-[#000000] leading-[0.813rem] hover:text-[#969696] hover:ml-1 cursor-pointer">
                                  {subItem}
                                </p>
                                <img src={down} alt="" />
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default DesktopNavigation;
