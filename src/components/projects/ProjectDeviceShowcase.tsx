import Image from "next/image";
import type { Project } from "@/data/projects";
import { siteConfig } from "@/data/site";

export function ProjectDeviceShowcase({ project }: { project: Project }) {
  const showcase = project.deviceShowcase;
  const liveLink = project.links.find((link) => link.href.startsWith("http"));

  if (!showcase || !liveLink) return null;

  const labels = siteConfig.projectsPage;
  const openLabel = `${liveLink.label}: ${project.title}`;

  return (
    <section
      aria-labelledby="project-device-showcase-heading"
      className="space-y-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2
          className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
          id="project-device-showcase-heading"
        >
          {labels.deviceShowcaseTitle}
        </h2>
        <p className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">
          {labels.liveCaptureLabel}
        </p>
      </div>

      <div className="grid items-center gap-8 rounded-[var(--radius-lg)] border border-border bg-surface p-4 sm:p-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(17rem,0.7fr)] lg:p-8">
        <figure className="mx-auto w-full max-w-5xl">
          <a
            aria-label={openLabel}
            className="group block rounded-[1.15rem] border-[0.45rem] border-[#373a40] bg-gradient-to-b from-[#1b1d22] via-[#090a0c] to-[#202228] p-[0.28rem] shadow-[0_32px_70px_-36px_rgba(0,0,0,0.95)] outline-offset-4 transition-transform duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            href={liveLink.href}
            rel="noreferrer"
            target="_blank"
          >
            <span
              aria-hidden="true"
              className="mx-auto block h-1 w-10 rounded-full bg-[#41444a]"
            />
            <div className="mt-1 overflow-hidden rounded-[0.55rem] border border-[#50535a] bg-background">
              <div
                aria-hidden="true"
                className="flex h-8 items-center gap-1.5 border-b border-[#2b2e33] bg-[#17191e] px-3"
              >
                <span className="size-2 rounded-full bg-[#fa6860]" />
                <span className="size-2 rounded-full bg-[#f2bd4d]" />
                <span className="size-2 rounded-full bg-[#4fbd75]" />
                <span className="ml-2 min-w-0 flex-1 truncate rounded-md border border-white/5 bg-[#0d0f13] px-3 py-1 text-center font-mono text-[0.58rem] text-[#b6bac2]">
                  {liveLink.href.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                </span>
                <span
                  className="hidden text-[0.6rem] text-[#9298a2] sm:inline"
                  aria-hidden="true"
                >
                  ↻
                </span>
              </div>
              <div className="relative aspect-[16/9] overflow-hidden bg-background">
                <Image
                  alt={showcase.desktopAlt}
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.015] motion-reduce:transition-none"
                  fill
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  src={showcase.desktopImage}
                />
              </div>
            </div>
          </a>
          <figcaption className="mt-3 text-center font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted">
            {labels.desktopScreenLabel}
          </figcaption>
          <div
            aria-hidden="true"
            className="mx-auto h-[0.32rem] w-[96%] rounded-b-[50%] bg-gradient-to-b from-[#666a72] via-[#25272d] to-[#090a0c] shadow-md"
          />
          <div
            aria-hidden="true"
            className="relative mx-auto h-2.5 w-[22%] rounded-b-xl border-x border-[#44474e] bg-gradient-to-b from-[#363940] to-[#17191d]"
          >
            <span className="absolute inset-x-0 top-0 mx-auto h-px w-2/3 bg-white/15" />
          </div>
        </figure>

        <div className="mx-auto grid w-full max-w-[25rem] grid-cols-2 items-end gap-3 sm:gap-5 lg:max-w-none">
          <PhonePreview
            alt={showcase.mobileAlt}
            deviceLabel={labels.samsungDeviceLabel}
            href={liveLink.href}
            image={showcase.mobileImage}
            openLabel={openLabel}
            variant="samsung"
          />
          <PhonePreview
            alt={showcase.mobileAlt}
            deviceLabel={labels.iphoneDeviceLabel}
            href={liveLink.href}
            image={showcase.mobileImage}
            openLabel={openLabel}
            variant="iphone"
          />
        </div>
      </div>
    </section>
  );
}

function PhonePreview({
  alt,
  deviceLabel,
  href,
  image,
  openLabel,
  variant,
}: {
  alt: string;
  deviceLabel: string;
  href: string;
  image: string;
  openLabel: string;
  variant: "samsung" | "iphone";
}) {
  return (
    <figure className="min-w-0">
      <a
        aria-label={openLabel}
        className={`relative mx-auto block w-full max-w-[12rem] overflow-visible border-[0.22rem] p-[0.25rem] shadow-[0_25px_50px_-25px_rgba(0,0,0,0.95),inset_0_0_0_1px_rgba(255,255,255,0.38)] outline-offset-4 transition-transform duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
          variant === "iphone"
            ? "rounded-[2.45rem] border-[#9da0a6] bg-gradient-to-br from-[#e0e1e3] via-[#45484f] to-[#c6c8cd]"
            : "rounded-[1.9rem] border-[#80848b] bg-gradient-to-br from-[#d9dadd] via-[#32353a] to-[#8e9299]"
        }`}
        href={href}
        rel="noreferrer"
        target="_blank"
      >
        {variant === "samsung" ? (
          <>
            <span
              aria-hidden="true"
              className="absolute -left-[0.34rem] top-[22%] z-20 h-12 w-[0.16rem] rounded-l bg-gradient-to-r from-[#303238] to-[#a5a8ad]"
            />
            <span
              aria-hidden="true"
              className="absolute -right-[0.34rem] top-[18%] z-20 h-16 w-[0.16rem] rounded-r bg-gradient-to-l from-[#303238] to-[#a5a8ad]"
            />
          </>
        ) : (
          <span
            aria-hidden="true"
            className="absolute -right-[0.34rem] top-[24%] z-20 h-14 w-[0.16rem] rounded-r bg-gradient-to-l from-[#303238] to-[#a5a8ad]"
          />
        )}
        <div
          className={`relative aspect-[9/19.25] overflow-hidden bg-background ${variant === "iphone" ? "rounded-[2.05rem]" : "rounded-[1.48rem]"}`}
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 z-10 flex h-7 items-center justify-between px-3 pt-1 text-[0.42rem] font-semibold text-white drop-shadow"
          >
            <span>9:41</span>
            <span className="flex items-center gap-1">
              <span className="tracking-[-0.2em]">▮▮▮</span>
              <span>LTE</span>
              <span>●</span>
            </span>
          </div>
          <Image
            alt={alt}
            className="object-cover object-top"
            fill
            sizes="(max-width: 640px) 42vw, 180px"
            src={image}
          />
          <span
            aria-hidden="true"
            className={`absolute left-1/2 top-[0.36rem] z-20 -translate-x-1/2 bg-black shadow-[0_0_0_1px_rgba(255,255,255,0.05)] ${variant === "iphone" ? "h-[1.05rem] w-[35%] rounded-full" : "size-[0.48rem] rounded-full ring-2 ring-[#25282d]"}`}
          />
          {variant === "iphone" && (
            <span
              aria-hidden="true"
              className="absolute left-[59%] top-[0.68rem] z-20 size-[0.18rem] rounded-full bg-[#27354c]"
            />
          )}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 z-20 mx-auto mb-1 h-[0.18rem] w-[26%] rounded-full bg-white/80 shadow"
          />
        </div>
      </a>
      <figcaption className="mt-3 text-center font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted sm:text-[0.65rem] sm:tracking-[0.14em]">
        {deviceLabel}
      </figcaption>
    </figure>
  );
}
