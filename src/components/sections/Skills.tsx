import { skillGroups, toolMarqueeRows, tools, type ToolId } from "@/content/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ToolLogo } from "@/components/ui/ToolLogo";
import { toolLogos } from "@/components/ui/logos";
import { MarqueeControls } from "./Marquee";

const toolByName = new Map(
  Object.values(tools).map((t) => [t.name.toLowerCase(), t.id] as [string, ToolId]),
);
toolByName.set("ai-assisted sales workflows (claude)", "claude");

function MarqueeRow({
  ids,
  direction,
  label,
}: {
  ids: ToolId[];
  direction: "left" | "right";
  label: string;
}) {
  const items = (clone: boolean) =>
    ids.map((id) => (
      <li
        key={`${clone ? "c-" : ""}${id}`}
        className="logo-host mr-4 flex h-16 shrink-0 items-center rounded-2xl border border-line px-6 text-text sm:mr-5 sm:h-[4.5rem] sm:px-7"
      >
        <ToolLogo id={id} size="md" decorative={clone} />
      </li>
    ));
  return (
    <div className="marquee" data-direction={direction}>
      <div className="marquee-track">
        <ul className="flex" aria-label={label}>
          {items(false)}
        </ul>
        {/* Three hidden copies so the loop is seamless on wide screens */}
        {[1, 2, 3].map((n) => (
          <ul key={n} className="flex" aria-hidden="true" data-clone>
            {items(true)}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function Skills({ index }: { index: string }) {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative z-10 section-pad">
      <div className="container-site">
        <SectionHeading
          id="skills-title"
          index={index}
          eyebrow="Skills & sales stack"
          title="Skills, stack and markets."
          intro="What I do in each part of the sales cycle, the tools I do it with, and who I sell to."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.id}
              data-reveal
              className={`card card-hairline p-6 sm:p-7${group.id === "closing" ? "lg:row-span-2" : ""}`}
            >
              <h3 className="eyebrow">{group.name}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const toolId =
                    group.id === "stack" ? toolByName.get(item.toLowerCase()) : undefined;
                  const asset = toolId ? toolLogos[toolId] : undefined;
                  // A wordmark already spells the name: show it alone (name stays in sr-only text).
                  const wordmark = asset?.kind === "file" && !asset.label;
                  return (
                    <li key={item} className={toolId ? "logo-host chip" : "chip"}>
                      {toolId && wordmark ? (
                        <ToolLogo id={toolId} size="xs" />
                      ) : (
                        <>
                          {toolId ? (
                            <ToolLogo id={toolId} size="xs" decorative showLabel={false} />
                          ) : null}
                          {item}
                        </>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-16 md:mt-20" id="tool-marquee">
        <div className="container-site mb-6 flex flex-wrap items-center justify-between gap-4">
          <p className="eyebrow">My sales stack</p>
          <MarqueeControls targetId="tool-marquee" />
        </div>
        <div className="space-y-4 sm:space-y-5">
          <MarqueeRow ids={toolMarqueeRows[0]} direction="left" label="Sales tools, row 1" />
          <MarqueeRow ids={toolMarqueeRows[1]} direction="right" label="Sales tools, row 2" />
        </div>
      </div>
    </section>
  );
}
