import { pipelineStages } from "@/content/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ToolLogo } from "@/components/ui/ToolLogo";

/**
 * Stage nodes on the board (SVG user units, viewBox 0 0 640 460). The path only
 * climbs, so the deal card (which rides below the path) never hides the next stage.
 */
const NODES = [
  [64, 258],
  [174, 222],
  [284, 186],
  [392, 144],
  [498, 104],
  [592, 56],
] as const;

/** Smooth S-curves between consecutive nodes (horizontal tangents at each node). */
const segment = (a: readonly [number, number], b: readonly [number, number]) => {
  const dx = (b[0] - a[0]) / 2;
  return `M${a[0]} ${a[1]} C${a[0] + dx} ${a[1]} ${b[0] - dx} ${b[1]} ${b[0]} ${b[1]}`;
};
const SEGMENTS = NODES.slice(1).map((n, i) => segment(NODES[i], n));
const FULL_PATH = SEGMENTS.map((d, i) => (i === 0 ? d : d.replace(/^M[^C]+/, ""))).join(" ");

export function HowISell({ index }: { index: string }) {
  const first = pipelineStages[0];
  return (
    <section id="how-i-sell" aria-labelledby="how-title" className="pipeline relative z-10">
      <div className="container-site section-pad pb-0 md:pb-0">
        <SectionHeading
          id="how-title"
          index={index}
          eyebrow="How I sell · Full-cycle sales"
          title="From first cold call to closed-won and expansion."
          intro="I find my own deals, run the whole sales process, and close. Here is how a deal moves through my pipeline, stage by stage."
        />
      </div>

      <div className="pipeline-scene" data-pipeline>
        <div className="pipeline-grid container-site grid w-full items-center gap-x-12 gap-y-10 py-14">
          <div className="pipeline-copy">
            {/* Stage tracker (desktop scroll story only; the list below has the same content) */}
            <div className="pipeline-tracker mb-10" aria-hidden="true">
              <div className="flex items-center justify-between font-mono text-[0.6875rem] tracking-[0.16em] text-muted uppercase">
                <span>
                  Stage <span data-tracker-index>1</span> of {pipelineStages.length}
                </span>
                <span data-tracker-name className="text-gold-text">
                  {first.name}
                </span>
              </div>
              <div className="mt-3 grid grid-cols-6 gap-1.5">
                {pipelineStages.map((s, i) => (
                  <span
                    key={s.id}
                    className="relative h-[3px] overflow-hidden rounded-full bg-[var(--bar-track)]"
                  >
                    <span
                      data-tracker-seg={i}
                      className="absolute inset-0 origin-left rounded-full bg-gold"
                      style={{ transform: `scaleX(${i === 0 ? 1 : 0})` }}
                    />
                  </span>
                ))}
              </div>
            </div>

            <ol className="pipeline-steps">
              {pipelineStages.map((stage, i) => (
                <li
                  key={stage.id}
                  data-step={i}
                  data-reveal
                  data-name={stage.name}
                  data-value={stage.stat?.value ?? ""}
                  data-label={stage.stat?.label ?? stage.title}
                  className={`pipeline-step relative${i === 0 ? "is-active" : ""}`}
                >
                  <span className="pipeline-step-node" aria-hidden="true">
                    <span className="mono-num">{String(i + 1).padStart(2, "0")}</span>
                  </span>
                  <p className="eyebrow">
                    <span className="sr-only">
                      Stage {i + 1} of {pipelineStages.length}:{" "}
                    </span>
                    {stage.name}
                  </p>
                  <h3 className="mt-3 font-display text-h3">{stage.title}</h3>
                  <p className="mt-3 max-w-md text-[1.0625rem] leading-relaxed text-muted">
                    {stage.body}
                  </p>
                  {stage.skills.length ? (
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Skills">
                      {stage.skills.map((skill) => (
                        <li key={skill} className="chip">
                          {skill}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {stage.tools.length ? (
                    <ul className="mt-4 flex flex-wrap items-center gap-2" aria-label="Tools">
                      {stage.tools.map((tool) => (
                        <li key={tool} className="logo-host chip text-text">
                          <ToolLogo id={tool} size="xs" />
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {stage.stat ? (
                    <p className="step-stat mt-5 flex items-baseline gap-3">
                      <span className="font-mono text-2xl font-medium text-gold-text">
                        {stage.stat.value}
                      </span>
                      <span className="text-sm text-muted">{stage.stat.label}</span>
                    </p>
                  ) : null}
                </li>
              ))}
            </ol>
          </div>

          {/* The deal board: a deal card travels along the gold path (desktop scroll story) */}
          <div className="pipeline-board relative" aria-hidden="true">
            <div className="relative mx-auto aspect-[640/460] w-full max-w-[640px]" data-board>
              <svg
                viewBox="0 0 640 460"
                className="absolute inset-0 h-full w-full overflow-visible"
                fill="none"
              >
                <defs>
                  <linearGradient id="pipe-gold" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="var(--gold)" stopOpacity="0.55" />
                    <stop offset="1" stopColor="var(--gold)" />
                  </linearGradient>
                </defs>
                <path
                  d={FULL_PATH}
                  stroke="var(--border-strong)"
                  strokeWidth="1.5"
                  strokeDasharray="2 7"
                  strokeLinecap="round"
                />
                <path
                  d={FULL_PATH}
                  data-board-progress
                  stroke="url(#pipe-gold)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="1 1"
                  strokeDashoffset={1}
                />
                {SEGMENTS.map((d, i) => (
                  <path key={i} d={d} data-board-seg={i} stroke="none" />
                ))}
                {NODES.map(([x, y], i) => (
                  <g key={i} data-board-node={i} className={i === 0 ? "is-reached" : undefined}>
                    <circle
                      cx={x}
                      cy={y}
                      r="11"
                      className="board-node-halo"
                      fill="var(--gold)"
                      opacity="0"
                    />
                    <circle
                      cx={x}
                      cy={y}
                      r="6"
                      className="board-node"
                      fill="var(--bg)"
                      stroke="var(--border-strong)"
                      strokeWidth="1.5"
                    />
                  </g>
                ))}
              </svg>
              {NODES.map(([x, y], i) => (
                <span
                  key={i}
                  data-board-label={i}
                  className="board-label absolute -translate-x-1/2 font-mono text-[0.625rem] tracking-[0.14em] whitespace-nowrap text-muted uppercase"
                  style={{ left: `${(x / 640) * 100}%`, top: `calc(${(y / 460) * 100}% - 30px)` }}
                >
                  {String(i + 1).padStart(2, "0")}{" "}
                  {pipelineStages[i].name.replace(" & negotiation", "")}
                </span>
              ))}

              {/* Deal card */}
              {/* Positioned by the motion runtime (it rides the path, staying inside the board) */}
              <div
                data-deal-card
                className="absolute top-0 left-0 w-[13.5rem] will-change-transform"
              >
                <div className="deal-card card relative overflow-visible p-4 shadow-[var(--shadow-card)]">
                  <div className="flex items-center justify-between font-mono text-[0.625rem] tracking-[0.16em] text-muted uppercase">
                    <span className="flex items-center gap-1.5">
                      <span className="size-1.5 rotate-45 bg-gold" /> Deal
                    </span>
                    <span>
                      <span data-deal-index>1</span>/{pipelineStages.length}
                    </span>
                  </div>
                  <div className="mt-2 h-6 overflow-hidden">
                    <span
                      data-deal-stage
                      className="block truncate font-display text-[1.0625rem] leading-6"
                    >
                      {first.name}
                    </span>
                  </div>
                  <div
                    data-deal-value
                    className="mt-2 h-7 font-mono text-[1.5rem] leading-7 font-medium whitespace-nowrap text-gold-text"
                  >
                    {first.stat?.value}
                  </div>
                  <p
                    data-deal-label
                    className="mt-1.5 line-clamp-2 h-[2.5em] text-[0.75rem] leading-[1.25] text-muted"
                  >
                    {first.stat?.label ?? first.title}
                  </p>
                  <div className="mt-3 h-[3px] overflow-hidden rounded-full bg-[var(--bar-track)]">
                    <span
                      data-deal-progress
                      className="block h-full origin-left rounded-full bg-gold"
                      style={{ transform: `scaleX(${1 / pipelineStages.length})` }}
                    />
                  </div>
                  <span
                    className="deal-burst pointer-events-none absolute top-1/2 left-1/2"
                    data-deal-burst
                  >
                    {Array.from({ length: 12 }, (_, i) => (
                      <span key={i} style={{ "--a": `${i * 30}deg` } as React.CSSProperties} />
                    ))}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
