import type { ProjectIllustrationData } from "@/data/projects";
import { confidentialVisualLabel } from "@/data/projects";

export function ProjectIllustration({
  illustration,
  className = "",
}: {
  illustration: ProjectIllustrationData;
  className?: string;
}) {
  return (
    <figure
      className={`relative aspect-[16/9] overflow-hidden rounded-[var(--radius-md)] border border-border bg-background ${className}`}
    >
      <svg
        aria-label={illustration.alt}
        className="h-full w-full"
        role="img"
        viewBox="0 0 720 405"
      >
        <title>{illustration.alt}</title>
        <desc>Vector artwork with synthetic sample data.</desc>
        <defs>
          <linearGradient
            id={`${illustration.kind}-glow`}
            x1="0"
            x2="1"
            y1="0"
            y2="1"
          >
            <stop offset="0%" stopColor="var(--accent-subtle)" />
            <stop offset="100%" stopColor="var(--surface)" />
          </linearGradient>
        </defs>
        <rect fill="var(--bg)" height="405" width="720" />
        <path
          d="M0 310H720M0 350H720M70 0V405M650 0V405"
          stroke="var(--border)"
        />
        <circle
          cx="570"
          cy="78"
          fill={`url(#${illustration.kind}-glow)`}
          r="148"
        />
        <text
          fill="var(--accent-text)"
          fontFamily="var(--font-mono)"
          fontSize="13"
          fontWeight="700"
          letterSpacing="2"
          x="34"
          y="45"
        >
          SAMPLE DATA · FICTIONAL RECORDS
        </text>

        {illustration.kind === "factopay-transfer" ? (
          <>
            <text
              fill="var(--fg)"
              fontFamily="var(--font-display)"
              fontSize="25"
              fontWeight="700"
              x="34"
              y="94"
            >
              SAMPLE TRANSFER FLOW
            </text>
            <rect
              fill="var(--surface)"
              height="125"
              rx="14"
              stroke="var(--border-strong)"
              width="178"
              x="34"
              y="134"
            />
            <text
              fill="var(--fg-muted)"
              fontFamily="var(--font-mono)"
              fontSize="12"
              x="54"
              y="164"
            >
              SAMPLE SENDER
            </text>
            <text
              fill="var(--fg)"
              fontFamily="var(--font-sans)"
              fontSize="19"
              fontWeight="700"
              x="54"
              y="202"
            >
              GHS 250.00
            </text>
            <path
              d="M226 196H286"
              markerEnd={`url(#${illustration.kind}-arrow)`}
              stroke="var(--accent-text)"
              strokeWidth="3"
            />
            <rect
              fill="var(--accent-subtle)"
              height="100"
              rx="14"
              stroke="var(--accent-text)"
              width="144"
              x="288"
              y="146"
            />
            <text
              fill="var(--accent-text)"
              fontFamily="var(--font-mono)"
              fontSize="12"
              fontWeight="700"
              x="311"
              y="181"
            >
              REDIS LAYER
            </text>
            <text
              fill="var(--fg)"
              fontFamily="var(--font-sans)"
              fontSize="14"
              x="311"
              y="209"
            >
              Duplicate guard
            </text>
            <path
              d="M436 196H492"
              markerEnd={`url(#${illustration.kind}-arrow)`}
              stroke="var(--accent-text)"
              strokeWidth="3"
            />
            <rect
              fill="var(--surface)"
              height="125"
              rx="14"
              stroke="var(--border-strong)"
              width="178"
              x="494"
              y="134"
            />
            <text
              fill="var(--fg-muted)"
              fontFamily="var(--font-mono)"
              fontSize="12"
              x="514"
              y="164"
            >
              SAMPLE RECIPIENT
            </text>
            <text
              fill="var(--fg)"
              fontFamily="var(--font-sans)"
              fontSize="19"
              fontWeight="700"
              x="514"
              y="202"
            >
              USD 20.00
            </text>
          </>
        ) : null}

        {illustration.kind === "pledgepay-savings" ? (
          <>
            <text
              fill="var(--fg)"
              fontFamily="var(--font-display)"
              fontSize="25"
              fontWeight="700"
              x="34"
              y="94"
            >
              SAMPLE SAVINGS GOAL
            </text>
            <rect
              fill="var(--surface)"
              height="204"
              rx="18"
              stroke="var(--border-strong)"
              width="300"
              x="34"
              y="128"
            />
            <text
              fill="var(--fg-muted)"
              fontFamily="var(--font-mono)"
              fontSize="12"
              x="58"
              y="164"
            >
              GROUP GOAL · SAMPLE
            </text>
            <text
              fill="var(--fg)"
              fontFamily="var(--font-display)"
              fontSize="30"
              fontWeight="700"
              x="58"
              y="211"
            >
              GHS 250 / 500
            </text>
            <rect
              fill="var(--border-strong)"
              height="12"
              rx="6"
              width="252"
              x="58"
              y="231"
            />
            <rect
              fill="var(--accent-text)"
              height="12"
              rx="6"
              width="126"
              x="58"
              y="231"
            />
            <text
              fill="var(--fg-muted)"
              fontFamily="var(--font-sans)"
              fontSize="14"
              x="58"
              y="278"
            >
              SAMPLE CONTRIBUTIONS
            </text>
            <circle
              cx="403"
              cy="171"
              fill="var(--accent-subtle)"
              r="25"
              stroke="var(--accent-text)"
            />
            <circle
              cx="403"
              cy="246"
              fill="var(--accent-subtle)"
              r="25"
              stroke="var(--accent-text)"
            />
            <text
              fill="var(--fg)"
              fontFamily="var(--font-mono)"
              fontSize="13"
              x="445"
              y="176"
            >
              SAMPLE MEMBER 01
            </text>
            <text
              fill="var(--fg-muted)"
              fontFamily="var(--font-mono)"
              fontSize="12"
              x="445"
              y="198"
            >
              GHS 100
            </text>
            <text
              fill="var(--fg)"
              fontFamily="var(--font-mono)"
              fontSize="13"
              x="445"
              y="251"
            >
              SAMPLE MEMBER 02
            </text>
            <text
              fill="var(--fg-muted)"
              fontFamily="var(--font-mono)"
              fontSize="12"
              x="445"
              y="273"
            >
              GHS 150
            </text>
          </>
        ) : null}

        {illustration.kind === "gabby-admin" ? (
          <>
            <text
              fill="var(--fg)"
              fontFamily="var(--font-display)"
              fontSize="25"
              fontWeight="700"
              x="34"
              y="94"
            >
              DEMO ORDER BOARD
            </text>
            <rect
              fill="var(--surface)"
              height="204"
              rx="16"
              stroke="var(--border-strong)"
              width="652"
              x="34"
              y="128"
            />
            <path
              d="M34 179H686M34 232H686M34 285H686"
              stroke="var(--border)"
            />
            <text
              fill="var(--fg-muted)"
              fontFamily="var(--font-mono)"
              fontSize="11"
              letterSpacing="1"
              x="56"
              y="160"
            >
              SAMPLE ORDER
            </text>
            <text
              fill="var(--fg-muted)"
              fontFamily="var(--font-mono)"
              fontSize="11"
              letterSpacing="1"
              x="322"
              y="160"
            >
              WORKFLOW
            </text>
            <text
              fill="var(--fg-muted)"
              fontFamily="var(--font-mono)"
              fontSize="11"
              letterSpacing="1"
              x="536"
              y="160"
            >
              SAMPLE TOTAL
            </text>
            <text
              fill="var(--fg)"
              fontFamily="var(--font-mono)"
              fontSize="13"
              x="56"
              y="211"
            >
              SAMPLE ORDER 001
            </text>
            <text
              fill="var(--fg)"
              fontFamily="var(--font-sans)"
              fontSize="14"
              x="322"
              y="211"
            >
              Fitting booked
            </text>
            <text
              fill="var(--accent-text)"
              fontFamily="var(--font-mono)"
              fontSize="13"
              x="536"
              y="211"
            >
              GHS 350
            </text>
            <text
              fill="var(--fg)"
              fontFamily="var(--font-mono)"
              fontSize="13"
              x="56"
              y="264"
            >
              SAMPLE ORDER 002
            </text>
            <text
              fill="var(--fg)"
              fontFamily="var(--font-sans)"
              fontSize="14"
              x="322"
              y="264"
            >
              In progress
            </text>
            <text
              fill="var(--accent-text)"
              fontFamily="var(--font-mono)"
              fontSize="13"
              x="536"
              y="264"
            >
              GHS 420
            </text>
            <text
              fill="var(--fg)"
              fontFamily="var(--font-mono)"
              fontSize="13"
              x="56"
              y="317"
            >
              SAMPLE ORDER 003
            </text>
            <text
              fill="var(--fg)"
              fontFamily="var(--font-sans)"
              fontSize="14"
              x="322"
              y="317"
            >
              Ready for pickup
            </text>
            <text
              fill="var(--accent-text)"
              fontFamily="var(--font-mono)"
              fontSize="13"
              x="536"
              y="317"
            >
              GHS 180
            </text>
          </>
        ) : null}

        <defs>
          <marker
            id={`${illustration.kind}-arrow`}
            markerHeight="8"
            markerWidth="8"
            orient="auto"
            refX="7"
            refY="4"
            viewBox="0 0 8 8"
          >
            <path d="M0 0 8 4 0 8Z" fill="var(--accent-text)" />
          </marker>
        </defs>
      </svg>
      <figcaption className="absolute inset-x-3 bottom-3 rounded-md border border-white/15 bg-black/75 px-3 py-2 text-center font-mono text-[0.62rem] leading-4 text-white sm:text-xs">
        {confidentialVisualLabel}
      </figcaption>
    </figure>
  );
}
