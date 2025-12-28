"use client";

import { Box, Stack } from "@atlaskit/primitives";
import { ReactNode } from "react";

interface PageLayoutProps {
  children: ReactNode;
}

export function PageLayout({ children }: PageLayoutProps) {
  return (
    <Box padding="space.600">
      <Stack space="space.600">{children}</Stack>
    </Box>
  );
}
