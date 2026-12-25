export default function Tile({ src }: { src?: string }) {
  return <div className={"tile" + (src ? " has" : "")}>{src ? <img src={src} alt="" loading="lazy" decoding="async" /> : null}</div>;
}
