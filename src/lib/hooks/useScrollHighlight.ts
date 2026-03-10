"use client";

import { useCallback, useEffect, useState } from "react";
import { getCurrentSectionMark, getLandmarkY, ScrollHighlightLandmark } from "@/lib/scrollUtils";

export function useScrollHighlight(landmarks: ScrollHighlightLandmark[]): {
  landmarkName: string | "above" | "below" | null;
} {
  const [currentLandmark, setCurrentSection] = useState<string | null>("above");

  const getCurrentSection = useCallback((): string | null => {
    if (typeof window === "undefined") return null;
    if (!landmarks) return null;

    let currentSectionMark = getCurrentSectionMark();
    let current = "above";
    for (let i = 0; i < landmarks.length; i++) {
      let sectionY = getLandmarkY(landmarks[i]);
      if (sectionY && sectionY < currentSectionMark) current = landmarks[i].elementId;
    }
    return current;
  }, [landmarks]);

  const updateHighlightedSection = useCallback(() => {
    let newCurrentSection = getCurrentSection();
    setCurrentSection(newCurrentSection);
  }, [getCurrentSection]);

  useEffect(() => {
    window.addEventListener("scroll", updateHighlightedSection);
    updateHighlightedSection();
    return () => {
      window.removeEventListener("scroll", updateHighlightedSection);
    };
  }, [updateHighlightedSection]);

  return {
    landmarkName: currentLandmark,
  };
}
