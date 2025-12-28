"use client";

import Link from "next/link";

export function BackButton() {
  return (
    <Link href="/" className="inline-block px-4 py-2 text-blue-600 hover:text-blue-800 hover:underline">
      ← Back to Show
    </Link>
  );
}
