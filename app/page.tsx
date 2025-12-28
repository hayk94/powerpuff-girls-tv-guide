import { Suspense } from "react";
import { fetchShow } from "@/lib/api";
import { ShowHeader } from "@/components/ShowHeader";
import { EpisodeListAsync } from "@/components/EpisodeList/EpisodeListAsync";
import { EpisodeListSkeleton } from "@/components/EpisodeList/EpisodeListSkeleton";
import { PageLayout } from "@/components/PageLayout";

export default async function ShowDetailsPage() {
  // Fetch show data first (fast)
  const show = await fetchShow();

  return (
    <PageLayout>
      <ShowHeader show={show} />
      <Suspense fallback={<EpisodeListSkeleton />}>
        <EpisodeListAsync />
      </Suspense>
    </PageLayout>
  );
}
