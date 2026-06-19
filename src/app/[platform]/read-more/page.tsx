import { platforms } from "@/config/platforms";
import ReadMoreClient from "./ReadMoreClient";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return platforms.map((p) => ({
    platform: p.id,
  }));
}

export default async function ReadMorePage({ params }: { params: Promise<{ platform: string }> }) {
  const { platform: platformId } = await params;
  const platform = platforms.find((p) => p.id === platformId);

  if (!platform) {
    notFound();
  }

  return <ReadMoreClient platformId={platform.id} />;
}
