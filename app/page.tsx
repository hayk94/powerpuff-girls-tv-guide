"use client";

import Button from "@atlaskit/button";
import Heading from "@atlaskit/heading";
import { Box, Stack } from "@atlaskit/primitives";

export default function Home() {
  return (
    <Box padding="space.400">
      <Stack space="space.400">
        <Heading size="large">Powerpuff Girls TV Guide</Heading>
        <Box>
          <p>
            Welcome! This is a test page to verify the Atlassian Design System
            setup.
          </p>
        </Box>
        <Button appearance="primary">Get Started</Button>
      </Stack>
    </Box>
  );
}
