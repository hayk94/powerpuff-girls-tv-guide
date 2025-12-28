"use client";

import { Box, Inline, Stack, xcss } from "@atlaskit/primitives";
import Heading from "@atlaskit/heading";
import Link from "next/link";
import Image from "next/image";
import { mockEpisodes, mockShow } from "@/lib/mock-data";
import { stripHtml } from "@/lib/utils";

const showHeaderStyles = xcss({
  display: "flex",
  flexDirection: "column",
  gap: "space.400",
});

const showInfoStyles = xcss({
  display: "flex",
  flexDirection: "column",
  gap: "space.200",
});

const episodeCardStyles = xcss({
  padding: "space.300",
  backgroundColor: "color.background.neutral",
  cursor: "pointer",
  ":hover": {
    backgroundColor: "color.background.neutral.hovered",
  },
});

export default function ShowDetailsPage() {
  const show = mockShow;
  const episodes = mockEpisodes;

  return (
    <Box padding="space.600">
      <Stack space="space.600">
        {/* Show Header */}
        <Box xcss={showHeaderStyles}>
          <Box
            style={{
              display: "flex",
              gap: "2rem",
              flexDirection: "row",
              alignItems: "flex-start",
            }}
          >
            {/* Show Image */}
            {show.image && (
              <Box
                style={{
                  position: "relative",
                  width: "300px",
                  height: "450px",
                  borderRadius: "8px",
                  overflow: "hidden",
                }}
              >
                <Image
                  src={show.image.medium}
                  alt={show.name}
                  fill
                  style={{ objectFit: "cover" }}
                  priority
                />
              </Box>
            )}

            {/* Show Info */}
            <Box xcss={showInfoStyles} style={{ flex: 1 }}>
              <Heading size="xlarge">{show.name}</Heading>

              <Inline space="space.100" alignBlock="center">
                {show.genres.map((genre) => (
                  <Box
                    key={genre}
                    padding="space.050"
                    style={{
                      backgroundColor:
                        "var(--ds-background-accent-blue-subtler)",
                      borderRadius: "4px",
                      padding: "4px 8px",
                      fontSize: "0.875rem",
                    }}
                  >
                    {genre}
                  </Box>
                ))}
              </Inline>

              <Box>
                <p
                  style={{
                    margin: 0,
                    fontSize: "0.875rem",
                    color: "var(--ds-text-subtlest)",
                  }}
                >
                  {show.status} • {show.premiered}
                  {show.ended && ` - ${show.ended}`} • {show.network?.name}
                </p>
              </Box>

              <Box>
                <p style={{ margin: 0, lineHeight: 1.6 }}>
                  {stripHtml(show.summary)}
                </p>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Episodes List */}
        <Stack space="space.300">
          <Heading size="large">Episodes</Heading>

          <Stack space="space.200">
            {episodes.map((episode) => (
              <Link
                key={episode.id}
                href={`/episode/${episode.id}`}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <Box xcss={episodeCardStyles} style={{ borderRadius: "8px" }}>
                  <Box
                    style={{
                      display: "flex",
                      gap: "1rem",
                      alignItems: "flex-start",
                    }}
                  >
                    {/* Episode Image */}
                    {episode.image && (
                      <Box
                        style={{
                          position: "relative",
                          width: "160px",
                          height: "90px",
                          borderRadius: "4px",
                          overflow: "hidden",
                          flexShrink: 0,
                        }}
                      >
                        <Image
                          src={episode.image.medium}
                          alt={episode.name}
                          fill
                          style={{ objectFit: "cover" }}
                        />
                      </Box>
                    )}

                    {/* Episode Info */}
                    <Box style={{ flex: 1 }}>
                      <Heading size="small">
                        S{episode.season}E{episode.number}: {episode.name}
                      </Heading>
                      <p
                        style={{
                          margin: "0.5rem 0 0",
                          fontSize: "0.875rem",
                          color: "var(--ds-text-subtlest)",
                        }}
                      >
                        {episode.airdate} • {episode.runtime} min
                      </p>
                      {episode.summary && (
                        <p
                          style={{
                            margin: "0.5rem 0 0",
                            fontSize: "0.875rem",
                            lineHeight: 1.5,
                          }}
                        >
                          {stripHtml(episode.summary)}
                        </p>
                      )}
                    </Box>
                  </Box>
                </Box>
              </Link>
            ))}
          </Stack>
        </Stack>
      </Stack>
    </Box>
  );
}
