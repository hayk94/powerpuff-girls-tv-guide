"use client";

import Link from "next/link";

export function BackButton() {
  return (
    <nav aria-label="Breadcrumb">
      <Link 
        href="/" 
        className="inline-block px-4 py-2 text-blue-600 hover:text-blue-800 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded"
        aria-label="Go back to show details page"
      >
        ← Back to Show
      </Link>
    </nav>
  );
}
