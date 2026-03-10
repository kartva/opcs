"use client";

export function useLocation() {
  return {
    query: {} as Record<string, string>,
    pathname: typeof window !== "undefined" ? window.location.pathname : "/",
    url: typeof window !== "undefined" ? window.location.href : "",
  };
}

export function useNavigate() {
  return (to: any, _options?: any) => {
    if (typeof window === "undefined") return;
    if (typeof to === "string") {
      window.history.replaceState(null, "", to);
    } else if (to?.hash !== undefined) {
      window.history.replaceState(null, "", (to.search || "") + (to.hash || ""));
    }
  };
}

export function useSubscribedLocation() {
  return useLocation();
}
