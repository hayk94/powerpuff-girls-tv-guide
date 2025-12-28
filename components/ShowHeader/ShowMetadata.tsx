"use client";

interface ShowMetadataProps {
  status: string;
  premiered: string;
  ended: string | null;
  network: string | null;
}

export function ShowMetadata({
  status,
  premiered,
  ended,
  network,
}: ShowMetadataProps) {
  return (
    <p className="m-0 text-sm text-gray-600">
      {status} • {premiered}
      {ended && ` - ${ended}`}
      {network && ` • ${network}`}
    </p>
  );
}
