"use client";

import React from 'react';

export function useTracking() {
  return { captureEvent: (..._args: any[]) => {} };
}

export function AnalyticsContext({ children }: { children: React.ReactNode; [key: string]: any }) {
  return children as React.ReactElement;
}
