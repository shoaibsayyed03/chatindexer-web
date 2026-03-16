"use client";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";
import React from "react";

interface CTAButtonProps {
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
}

export function CTAButton({
  onClick,
  children,
  className = "",
}: CTAButtonProps) {
  return (
    <Button
      className={`bg-primary hover:bg-primary/90 text-primary-foreground rounded-full transition-all duration-300 hover:scale-105 font-semibold ${className}`}
      onClick={() => window.open(siteConfig.chromeExtensionUrl, "_blank")}
    >
      {children}
    </Button>
  );
}
