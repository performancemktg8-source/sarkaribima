import { ReactNode } from "react";

// Tiny, safe text renderer for blog/page bodies (no raw HTML is ever injected).
// Supports: ## heading, ### subheading, - bullet lists, 1. numbered lists,
// ![alt](image-url), **bold**, *italic*, [text](link).
const safeUrl = (u: string) => (/^(https?:\/\/|\/|#|mailto:|tel:)/i.test(u) ? u : "#");

function inline(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  let last = 0, m: RegExpExecArray | null, i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const t = m[0];
    const k = `${keyBase}-${i++}`;
    if (t.startsWith("**")) out.push(<strong key={k}>{t.slice(2, -2)}</strong>);
    else if (t.startsWith("*")) out.push(<em key={k}>{t.slice(1, -1)}</em>);
    else {
      const mm = t.match(/^\[([^\]]+)\]\(([^)]+)\)$/)!;
      out.push(<a key={k} href={safeUrl(mm[2])}>{mm[1]}</a>);
    }
    last = m.index + t.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export default function Rich({ text }: { text: string }) {
  const blocks = (text || "").replace(/\r/g, "").split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  return (
    <div className="rich">
      {blocks.map((b, i) => {
        const lines = b.split("\n");
        if (b.startsWith("### ")) return <h3 key={i}>{inline(b.slice(4), `h${i}`)}</h3>;
        if (b.startsWith("## ")) return <h2 key={i}>{inline(b.slice(3), `h${i}`)}</h2>;
        const img = b.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
        if (img) return <img key={i} src={safeUrl(img[2])} alt={img[1]} loading="lazy" />;
        if (lines.every((l) => /^[-*] /.test(l)))
          return <ul key={i}>{lines.map((l, j) => <li key={j}>{inline(l.slice(2), `u${i}-${j}`)}</li>)}</ul>;
        if (lines.every((l) => /^\d+\. /.test(l)))
          return <ol key={i}>{lines.map((l, j) => <li key={j}>{inline(l.replace(/^\d+\. /, ""), `o${i}-${j}`)}</li>)}</ol>;
        return <p key={i}>{lines.map((l, j) => <span key={j}>{j > 0 && <br />}{inline(l, `p${i}-${j}`)}</span>)}</p>;
      })}
    </div>
  );
}
