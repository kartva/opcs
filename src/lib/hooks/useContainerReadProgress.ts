"use client";

import { useEffect } from "react";
import { getOffsetChainTop } from '@/lib/utils/domUtil';

interface UseContainerReadProgressProps {
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
  readingProgressBarRef: React.RefObject<HTMLDivElement | null>;
  postContentId?: string;
  disabled?: boolean;
}

export const useContainerReadProgress = ({
  scrollContainerRef,
  readingProgressBarRef,
  postContentId = "postContent",
  disabled = false,
}: UseContainerReadProgressProps) => {
  useEffect(() => {
    const container = scrollContainerRef?.current;
    if (!container || disabled) return;

    const update = () => {
      const postContentElement = document.getElementById(postContentId);
      if (!postContentElement || !readingProgressBarRef.current) return;

      const postContentTop = getOffsetChainTop(postContentElement);
      const postContentHeight = postContentElement.offsetHeight;

      const viewportBottomInContainer = container.scrollTop + container.clientHeight;
      const distanceFromPostTopToViewportBottom = viewportBottomInContainer - postContentTop;
      const scrollPercentRaw = (distanceFromPostTopToViewportBottom / postContentHeight) * 100;
      const clampedTopPercent = Math.max(0, Math.min(100, scrollPercentRaw));
      readingProgressBarRef.current.style.setProperty("--scrollAmount", `${clampedTopPercent}%`);

      const progressBarHeight = readingProgressBarRef.current.offsetHeight;
      const viewportTop = container.scrollTop;
      const viewportBottom = viewportTop + container.clientHeight;
      const postBottom = postContentTop + postContentHeight;
      const visibleTop = Math.max(postContentTop, viewportTop);
      const visibleBottom = Math.min(postBottom, viewportBottom);
      const visibleHeight = Math.max(0, visibleBottom - visibleTop);
      const visiblePostPortion = visibleHeight / postContentHeight;
      const windowHeightInPixels = Math.max(10, visiblePostPortion * progressBarHeight);
      readingProgressBarRef.current.style.setProperty("--windowHeight", `${windowHeightInPixels}px`);
    };

    update();
    container.addEventListener("scroll", update);
    return () => container.removeEventListener("scroll", update);
  }, [scrollContainerRef, readingProgressBarRef, postContentId, disabled]);
};
