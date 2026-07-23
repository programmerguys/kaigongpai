"use client";

import { useEffect } from "react";
import { getAcquisitionContext } from "@/lib/acquisition";

export function AcquisitionSession() {
  useEffect(() => {
    getAcquisitionContext();
  }, []);

  return null;
}
