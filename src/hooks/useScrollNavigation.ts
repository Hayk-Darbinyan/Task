import { useState, useEffect, useCallback } from "react";

interface ScrollNavigationState {
  scrollY: number;
  isMenuVisible: boolean;
  isMenuSticky: boolean;
  headerHeight: number;
}

interface UseScrollNavigationOptions {
  headerElementId: string;
  hideThreshold: number;
  stickyOffset: number;
}

export const useScrollNavigation = (
  options: UseScrollNavigationOptions
): ScrollNavigationState => {
  const { headerElementId, hideThreshold, stickyOffset } = options;

  const [scrollY, setScrollY] = useState(0);
  const [isMenuVisible, setIsMenuVisible] = useState(true);
  const [isMenuSticky, setIsMenuSticky] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(0);
  const [lastScrollY, setLastScrollY] = useState(0);

  const updateHeaderHeight = useCallback(() => {
    const headerElement = document.getElementById(headerElementId);
    if (headerElement) {
      setHeaderHeight(headerElement.offsetHeight);
    }
  }, [headerElementId]);

  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;
    setScrollY(currentScrollY);

    const shouldBeSticky = currentScrollY >= headerHeight + stickyOffset;
    setIsMenuSticky(shouldBeSticky);

    if (shouldBeSticky) {
      const scrollingDown = currentScrollY > lastScrollY;
      const pastHideThreshold = currentScrollY > headerHeight + hideThreshold;

      if (scrollingDown && pastHideThreshold) {
        setIsMenuVisible(false);
      } else if (!scrollingDown) {
        setIsMenuVisible(true);
      }
    } else {
      setIsMenuVisible(true);
    }

    setLastScrollY(currentScrollY);
  }, [lastScrollY, headerHeight, hideThreshold, stickyOffset]);

  useEffect(() => {
    updateHeaderHeight();
    window.addEventListener("resize", updateHeaderHeight);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateHeaderHeight);
    };
  }, [handleScroll, updateHeaderHeight]);

  return {
    scrollY,
    isMenuVisible,
    isMenuSticky,
    headerHeight,
  };
};
