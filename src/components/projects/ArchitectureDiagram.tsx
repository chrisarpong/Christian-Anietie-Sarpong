import type { ProjectDiagram } from "@/data/projects";

interface ArchitectureDiagramProps {
  diagram: ProjectDiagram;
  id: string;
}

function wrapText(value: string, maxLength: number) {
  const words = value.split(" ");
  const lines: string[] = [];
  let line = "";

  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (candidate.length > maxLength && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }

  if (line) lines.push(line);
  return lines;
}

export function ArchitectureDiagram({ diagram, id }: ArchitectureDiagramProps) {
  const nodeWidth = 180;
  const gap = 36;
  const height = 216;
  const width = Math.max(
    900,
    diagram.steps.length * nodeWidth + (diagram.steps.length - 1) * gap + 40
  );
  const startX =
    (width -
      (diagram.steps.length * nodeWidth + (diagram.steps.length - 1) * gap)) /
    2;

  return (
    <div className="overflow-x-auto rounded-[var(--radius-md)] border border-border bg-background/60 p-3 sm:p-5">
      <svg
        aria-labelledby={`${id}-diagram-title ${id}-diagram-description`}
        className="mx-auto h-auto min-w-[760px] w-full"
        role="img"
        viewBox={`0 0 ${width} ${height}`}
      >
        <title id={`${id}-diagram-title`}>{diagram.title}</title>
        <desc id={`${id}-diagram-description`}>
          {diagram.steps
            .map((step) => `${step.title}: ${step.detail}`)
            .join(". ")}
        </desc>
        <defs>
          <marker
            id={`${id}-arrow`}
            markerHeight="8"
            markerWidth="8"
            orient="auto"
            refX="6"
            refY="4"
            viewBox="0 0 8 8"
          >
            <path d="M0 0 8 4 0 8Z" fill="var(--accent-text)" />
          </marker>
        </defs>
        {diagram.steps.map((step, index) => {
          const x = startX + index * (nodeWidth + gap);
          const titleLines = wrapText(step.title, 19);
          const detailLines = wrapText(step.detail, 24);

          return (
            <g key={step.title}>
              {index < diagram.steps.length - 1 ? (
                <path
                  d={`M ${x + nodeWidth + 3} 108 H ${x + nodeWidth + gap - 8}`}
                  fill="none"
                  markerEnd={`url(#${id}-arrow)`}
                  stroke="var(--accent-text)"
                  strokeWidth="2"
                />
              ) : null}
              <rect
                fill="var(--surface)"
                height="158"
                rx="14"
                stroke="var(--border-strong)"
                width={nodeWidth}
                x={x}
                y="29"
              />
              <circle cx={x + 22} cy="53" fill="var(--accent-subtle)" r="12" />
              <text
                dominantBaseline="middle"
                fill="var(--accent-text)"
                fontFamily="var(--font-mono)"
                fontSize="11"
                fontWeight="600"
                textAnchor="middle"
                x={x + 22}
                y="53"
              >
                {String(index + 1).padStart(2, "0")}
              </text>
              <text
                fill="var(--fg)"
                fontFamily="var(--font-sans)"
                fontSize="14"
                fontWeight="600"
                x={x + 14}
                y="84"
              >
                {titleLines.slice(0, 2).map((line, lineIndex) => (
                  <tspan key={line} dy={lineIndex === 0 ? 0 : 18} x={x + 14}>
                    {line}
                  </tspan>
                ))}
              </text>
              <text
                fill="var(--fg-muted)"
                fontFamily="var(--font-sans)"
                fontSize="11"
                x={x + 14}
                y="130"
              >
                {detailLines.slice(0, 3).map((line, lineIndex) => (
                  <tspan key={line} dy={lineIndex === 0 ? 0 : 15} x={x + 14}>
                    {line}
                  </tspan>
                ))}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
