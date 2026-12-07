"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/site";
import type { ProjectImage } from "@/data/projects";

interface ProjectGalleryProps {
  images: ProjectImage[];
}

export function ProjectGallery({ images }: ProjectGalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { projectsPage } = siteConfig;
  const availableImages = images.filter(
    (image): image is ProjectImage & { src: string } => image.src !== null
  );
  const activeImage =
    activeIndex === null ? null : availableImages[activeIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (activeIndex !== null && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [activeIndex]);

  function moveImage(direction: -1 | 1) {
    if (activeIndex === null || availableImages.length < 2) return;
    setActiveIndex(
      (activeIndex + direction + availableImages.length) %
        availableImages.length
    );
  }

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        {images.map((image) => (
          <figure
            key={image.expectedPath}
            className="overflow-hidden rounded-[var(--radius-md)] border border-border bg-background/60"
          >
            {image.src ? (
              <button
                className="group relative block aspect-[16/10] w-full cursor-zoom-in text-left"
                onClick={() =>
                  setActiveIndex(
                    availableImages.findIndex(
                      (availableImage) =>
                        availableImage.expectedPath === image.expectedPath
                    )
                  )
                }
                type="button"
              >
                <Image
                  alt={image.alt}
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 560px"
                  src={image.src}
                />
                {image.kind ? (
                  <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-white backdrop-blur-sm">
                    {image.kind === "capture"
                      ? projectsPage.liveCaptureBadge
                      : projectsPage.conceptArtworkLabel}
                  </span>
                ) : null}
              </button>
            ) : (
              <div className="flex aspect-[16/10] flex-col justify-between gap-4 border-b border-dashed border-border-strong p-5 sm:p-6">
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-accent-text">
                  {projectsPage.missingImageLabel}
                </span>
                <div>
                  <p className="font-display text-lg font-semibold text-foreground">
                    {image.caption}
                  </p>
                  <p className="mt-3 break-all rounded bg-surface px-3 py-2 font-mono text-xs text-muted">
                    {projectsPage.missingImageNoticePrefix} {image.expectedPath}
                  </p>
                </div>
              </div>
            )}
            <figcaption className="px-4 py-3 text-sm text-muted">
              {image.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      <dialog
        aria-label={projectsPage.lightboxLabel}
        className="lightbox-dialog m-auto max-h-[92dvh] w-[min(96vw,76rem)] max-w-none overflow-hidden rounded-[var(--radius-lg)] border border-border-strong bg-surface p-0 text-foreground shadow-2xl backdrop:bg-black/80"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onClose={() => setActiveIndex(null)}
        ref={dialogRef}
      >
        {activeImage ? (
          <div className="relative flex max-h-[92dvh] flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 sm:px-6">
              <p className="min-w-0 truncate text-sm text-muted">
                {activeImage.caption}
              </p>
              <button
                aria-label={projectsPage.closeLightboxLabel}
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border-strong text-xl hover:bg-surface-elevated"
                onClick={() => dialogRef.current?.close()}
                type="button"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <div className="relative min-h-0 flex-1">
              <Image
                alt={activeImage.alt}
                className="!relative max-h-[calc(92dvh-7rem)] w-full object-contain"
                height={1000}
                sizes="96vw"
                src={activeImage.src ?? activeImage.expectedPath}
                width={1600}
              />
            </div>
            {availableImages.length > 1 ? (
              <div className="flex justify-between border-t border-border px-4 py-3 sm:px-6">
                <button
                  aria-label={projectsPage.prevImageLabel}
                  className="rounded-[var(--radius-md)] px-4 py-2 text-sm text-foreground hover:bg-surface-elevated"
                  onClick={() => moveImage(-1)}
                  type="button"
                >
                  ← {projectsPage.prevImageLabel}
                </button>
                <button
                  aria-label={projectsPage.nextImageLabel}
                  className="rounded-[var(--radius-md)] px-4 py-2 text-sm text-foreground hover:bg-surface-elevated"
                  onClick={() => moveImage(1)}
                  type="button"
                >
                  {projectsPage.nextImageLabel} →
                </button>
              </div>
            ) : null}
          </div>
        ) : null}
      </dialog>
    </>
  );
}
