"use client";

import Link from "next/link";

export function EpisodeNotFound() {
  return (
    <>
      <h1 className="text-3xl font-bold m-0">Episode not found</h1>
      <Link 
        href="/" 
        className="inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        aria-label="Return to show details page"
      >
        Back to Show
      </Link>
    </>
  );
}
