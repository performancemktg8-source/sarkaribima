import Tile from "./Tile";

export type Step = { title: string; text: string };

export default function ProcessBand({ title, steps, media, prefix }: { title: string; steps: Step[]; media?: Record<string, string>; prefix?: string }) {
  return (
    <section className="sec">
      <div className="wrap"><div className="proc-band">
        <div className="proc-head"><span className="eyebrow">How it works</span><h2>{title}</h2></div>
        <div className={"proc-grid" + (steps.length === 4 ? " four" : "")}>
          {steps.map((s, i) => (
            <div className="proc" key={i}>
              <div className="pnum">{i + 1}</div>
              <Tile src={prefix ? media?.[`${prefix}.${i}`] : undefined} />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div></div>
    </section>
  );
}
