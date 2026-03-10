"use client";

import { useEffect, useRef } from "react";
import { getClamper } from "@/lib/utils/mathUtils";
import { getOffsetChainTop } from '@/lib/utils/domUtil';

interface UsePostReadProgressProps {
  updateProgressBar: (element: HTMLDivElement, progressPercentage: number) => void;
  disabled?: boolean;
  delayStartOffset?: number;
  setScrollWindowHeight?: (element: HTMLDivElement, height: number) => void;
  useFixedToCScrollCalculation?: boolean;
}

const clampPct = getClamper(0, 100);

export const usePostReadProgress = ({ 
  updateProgressBar, 
  disabled = false, 
  delayStartOffset = 0, 
  setScrollWindowHeight, 
  useFixedToCScrollCalculation = true 
}: UsePostReadProgressProps) => {
  const readingProgressBarRef = useRef<HTMLDivElement|null>(null);

  const getOriginalScrollPct = (postBodyElement: HTMLElement, offset: number, clamp = true): number => {
    const postBodyBottomPos = postBodyElement.getBoundingClientRect().bottom - window.innerHeight;
    const totalHeight = window.scrollY + postBodyBottomPos;
    const scrollPercent = (1 - ((postBodyBottomPos + offset) / totalHeight)) * 100;
    return clamp ? clampPct(scrollPercent) : scrollPercent;
  }

  const getFixedToCScrollPct = (postBodyElement: HTMLElement, clamp = true): number => {
    const containerTop = getOffsetChainTop(postBodyElement); 
    const containerHeight = postBodyElement.offsetHeight;
    const bottomOfViewport = window.scrollY + window.innerHeight;
    const distanceFromPostTopToViewportBottom = bottomOfViewport - containerTop;
    const scrollPercent = (distanceFromPostTopToViewportBottom / containerHeight) * 100;
    if (clamp) return clampPct(scrollPercent);
    return scrollPercent;
  }
  
  const getScrollPct = (postBodyElement: HTMLElement, clamp = true): number => {
    if (useFixedToCScrollCalculation) {
      return getFixedToCScrollPct(postBodyElement, clamp);
    } else {
      return getOriginalScrollPct(postBodyElement, delayStartOffset, clamp);
    }
  }
  
  const getScrollWindowHeight = (postBodyElement: HTMLElement, readingProgressBarContainerElement: HTMLElement) => {
    const postRect = postBodyElement.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const tocHeight = readingProgressBarContainerElement.getBoundingClientRect().height;
    
    if (postRect.height <= viewportHeight) {
      return { displayedWindowScrollHeight: tocHeight };
    }
    
    const visibleTop = Math.max(0, Math.min(viewportHeight, postRect.top));
    const visibleBottom = Math.max(0, Math.min(viewportHeight, postRect.bottom));
    const visibleHeight = Math.max(0, visibleBottom - visibleTop);
    const visiblePostPortion = visibleHeight / postRect.height;
    const displayedWindowScrollHeight = Math.max(10, visiblePostPortion * tocHeight);
    
    return { displayedWindowScrollHeight };
  }

  const updateReadingProgressBar = (postBodyElement: HTMLElement | null) => {
    if (!postBodyElement || !readingProgressBarRef.current) return;
    const scrollPercent = getScrollPct(postBodyElement);
    updateProgressBar(readingProgressBarRef.current, scrollPercent);
  };

  const updateWindowHeight = (postBodyElement: HTMLElement | null) => {
    if (!postBodyElement || !readingProgressBarRef.current || !setScrollWindowHeight) return;
    const { displayedWindowScrollHeight } = getScrollWindowHeight(postBodyElement, readingProgressBarRef.current);
    setScrollWindowHeight(readingProgressBarRef.current, displayedWindowScrollHeight);
  };

  useEffect(() => {
    const postBodyRef = document.getElementById('postBody') ?? document.getElementById('tagContent');
    if (disabled) return;

    const updateFunc = () => {
      updateReadingProgressBar(postBodyRef);
      updateWindowHeight(postBodyRef);
    }
    updateFunc();
    window.addEventListener('scroll', updateFunc);

    return () => {
      window.removeEventListener('scroll', updateFunc);
    };
  }, [disabled]); // eslint-disable-line react-hooks/exhaustive-deps
  
  return { readingProgressBarRef };
};
