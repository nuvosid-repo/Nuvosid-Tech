"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";

/**
 * Link that smooth-scrolls when the target is on the current page:
 *  - "#id" or "/path#id" while already on /path → scroll to the section
 *  - "/path" while already on /path            → scroll back to the top
 * Anything else is a normal next/link route change (scroll is restored by
 * <SmoothScroll />, which also honours "#id" on the destination page).
 */
export default function SmartLink({ href, onClick, children, ...rest }) {
  const pathname = usePathname();
  const { scrollTo } = useApp();

  const [path, id] = href.split("#");
  const samePage = href.startsWith("#") || (!/^[a-z]+:/i.test(href) && (path || "/") === pathname);

  const handleClick = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || !samePage) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const target = !id || id === "top" ? 0 : document.getElementById(id);
    if (target === null) return;
    e.preventDefault();
    // Defer one tick so a closing mobile menu can release the scroll lock first.
    window.setTimeout(() => scrollTo(target), 0);
    history.replaceState(null, "", id && id !== "top" ? `${pathname}#${id}` : pathname);
  };

  return (
    <Link href={href} onClick={handleClick} scroll={!href.includes("#")} {...rest}>
      {children}
    </Link>
  );
}
