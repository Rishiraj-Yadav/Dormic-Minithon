import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

// Register the GSAP ScrollToPlugin
gsap.registerPlugin(ScrollToPlugin);

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Animate window to the top
    gsap.to(window, {
      duration: 1.5, // Animation duration in seconds
      scrollTo: {
        y: 0 // Scroll to the top (y-coordinate 0)
      },
      ease: "power3.inOut", // A smooth easing function
    });
  }, [pathname]); // This effect runs every time the page path changes

  return null; // This component does not render anything
};

export default ScrollToTop;