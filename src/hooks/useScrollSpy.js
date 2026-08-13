import { useEffect, useState } from "react";

export function useScrollSpy(ids, offset = 140) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    function onScroll() {
      // If at bottom of page, activate last item
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 50) {
        setActive(ids[ids.length - 1]);
        return;
      }

      const sections = ids
        .map((id) => document.getElementById(id))
        .filter(Boolean);

      let current = ids[0];
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= offset) {
          current = section.id;
        }
      }
      setActive(current);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ids, offset]);

  return active;
}
