"use client";

import Link, { type LinkProps } from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { trackAcquisitionEvent } from "@/lib/acquisition";

type AcquisitionLinkProps = LinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> & {
    children: ReactNode;
    trackingSource: string;
  };

export function AcquisitionLink({ children, trackingSource, onClick, ...props }: AcquisitionLinkProps) {
  return (
    <Link
      {...props}
      onClick={(event) => {
        trackAcquisitionEvent("cta_click", trackingSource);
        onClick?.(event);
      }}
    >
      {children}
    </Link>
  );
}
