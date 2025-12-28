"use client";

import { Box, Stack } from "@atlaskit/primitives";
import Heading from "@atlaskit/heading";
import Link from "next/link";
import Button from "@atlaskit/button";

export function EpisodeNotFound() {
  return (
    <Box padding="space.600">
      <Stack space="space.400">
        <Heading size="large">Episode not found</Heading>
        <Link href="/">
          <Button>Back to Show</Button>
        </Link>
      </Stack>
    </Box>
  );
}
