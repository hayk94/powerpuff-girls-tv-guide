"use client";

import Link from "next/link";
import Button from "@atlaskit/button";

export function BackButton() {
  return (
    <Link href="/">
      <Button appearance="subtle">← Back to Show</Button>
    </Link>
  );
}
