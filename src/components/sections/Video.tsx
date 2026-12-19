import { identity, sectionCopy, videoUrl } from "@/content/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VideoEmbed } from "./VideoEmbed";

/** Converts a Loom or YouTube share link to its embed URL. */
export function toEmbedUrl(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes("loom.com")) {
      const id = u.pathname.split("/").filter(Boolean).pop();
      return id ? `https://www.loom.com/embed/${id}` : null;
    }
    if (u.hostname === "youtu.be") {
      return `https://www.youtube-nocookie.com/embed/${u.pathname.slice(1)}?autoplay=1`;
    }
    if (u.hostname.includes("youtube.com")) {
      const id = u.searchParams.get("v") ?? u.pathname.split("/").filter(Boolean).pop();
      return id ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1` : null;
    }
  } catch {
    return null;
  }
  return null;
}

/** Hidden while profile.videoUrl is empty. */
export function Video({ index }: { index: string }) {
  const embed = videoUrl ? toEmbedUrl(videoUrl) : null;
  if (!embed) return null;
  return (
    <section id="video" aria-labelledby="video-title" className="relative z-10 section-pad">
      <div className="container-site">
        <SectionHeading
          id="video-title"
          index={index}
          eyebrow={sectionCopy.video.eyebrow}
          title={sectionCopy.video.title}
        />
        <div data-reveal className="card overflow-hidden p-2">
          <VideoEmbed src={embed} title={`Video intro from ${identity.name}`} />
        </div>
      </div>
    </section>
  );
}
