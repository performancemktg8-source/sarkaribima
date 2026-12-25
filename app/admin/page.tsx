"use client";
import { useEffect, useState } from "react";
import { login, logout, loadAdminData, saveContent } from "@/app/actions";
import { SiteContent, BlogPost, CustomPage, Settings, EMPTY_CONTENT, slugText, postSlug, pageSlug, isLive } from "@/lib/content";
import { slotGroups } from "@/lib/slots";
import { STARTER_PAGES } from "@/lib/starter";
import type { Lead } from "@/lib/db";

const HERO_PAGES: [string, string][] = [
  ["index", "Homepage"], ["car", "Car insurance"], ["bike", "Bike insurance"],
  ["health", "Health insurance"], ["life", "Life insurance"], ["travel", "Travel insurance"],
];

// ---------- image helpers ----------
// Big photos are resized in the browser first so uploads stay under the 4.5 MB server limit.
async function prepare(file: File): Promise<File> {
  if (!file.type.startsWith("image/") || file.type === "image/svg+xml" || file.type === "image/gif") return file;
  const bmp = await createImageBitmap(file).catch(() => null);
  if (!bmp) return file;
  const max = 1800;
  const scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
  if (scale === 1 && file.size < 1.5 * 1024 * 1024) return file;
  const w = Math.round(bmp.width * scale), h = Math.round(bmp.height * scale);
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  const ctx = cv.getContext("2d")!; ctx.drawImage(bmp, 0, 0, w, h);
  const toBlob = (type: string, q?: number) => new Promise<Blob | null>((r) => cv.toBlob(r, type, q));
  const isPng = file.type === "image/png";
  const base = file.name.replace(/\.\w+$/, "");
  let blob = isPng ? await toBlob("image/png") : await toBlob("image/jpeg", 0.85);
  let name = isPng ? file.name : base + ".jpg";
  if (blob && blob.size > 3.8 * 1024 * 1024) {
    ctx.globalCompositeOperation = "destination-over"; ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, w, h);
    blob = await toBlob("image/jpeg", 0.82); name = base + ".jpg";
  }
  return blob ? new File([blob], name, { type: blob.type }) : file;
}

async function uploadImage(file: File): Promise<string> {
  const f = await prepare(file);
  if (f.size > 4.4 * 1024 * 1024) throw new Error("Image is larger than 4 MB. Please compress it first.");
  const fd = new FormData(); fd.append("file", f);
  const res = await fetch("/api/upload", { method: "POST", body: fd });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || "Upload failed");
  return json.url as string;
}

function ImageField({ value, onChange, small }: { value?: string | null; onChange: (url: string) => void; small?: boolean }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  return (
    <div>
      {value && <img src={value} alt="" style={{ height: small ? 54 : 70, maxWidth: "100%", objectFit: "contain", borderRadius: 8, marginBottom: 8, background: "#f3f6f9" }} />}
      <input type="file" accept="image/*" style={{ fontSize: 12.5, maxWidth: "100%" }} onChange={async (e) => {
        const f = e.target.files?.[0]; if (!f) return;
        setBusy(true); setErr("");
        try { onChange(await uploadImage(f)); } catch (er) { setErr((er as Error).message); } finally { setBusy(false); e.target.value = ""; }
      }} />
      {busy && <span style={{ fontSize: 12, color: "var(--muted)", marginLeft: 8 }}>Uploading…</span>}
      <input style={{ marginTop: 8, fontSize: 13 }} placeholder="…or paste an image link" value={value || ""} onChange={(e) => onChange(e.target.value)} />
      {value && <button type="button" className="abtn" style={{ marginTop: 6 }} onClick={() => onChange("")}>Remove image</button>}
      {err && <div style={{ color: "var(--red)", fontSize: 12, marginTop: 6 }}>{err}</div>}
    </div>
  );
}

const today = () => new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
const FORMAT_HELP = "Formatting: ## Heading   ### Sub-heading   - bullet   1. numbered   **bold**   [link text](https://…)   ![alt](image-link)   (leave a blank line between paragraphs)";

type Tab = "banners" | "images" | "blog" | "pages" | "settings" | "leads";

export default function Admin() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [pw, setPw] = useState(""); const [authErr, setAuthErr] = useState("");
  const [tab, setTab] = useState<Tab>("banners");
  const [data, setData] = useState<SiteContent>(EMPTY_CONTENT);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [msg, setMsg] = useState("");
  const [saving, setSaving] = useState(false);

  async function refresh() {
    const r = await loadAdminData();
    if (r.ok) { setAuthed(true); setData({ ...EMPTY_CONTENT, ...(r.content || {}) }); setLeads(r.leads || []); }
    else setAuthed(false);
  }
  useEffect(() => { refresh(); }, []);

  async function doLogin(e: React.FormEvent) {
    e.preventDefault(); setAuthErr("");
    const r = await login(pw);
    if (r.ok) refresh(); else setAuthErr(r.error || "Login failed");
  }
  async function doLogout() { await logout(); setAuthed(false); }

  // ----- updaters -----
  const media = data.media || {};
  const setMedia = (k: string, url: string) => setData({ ...data, media: { ...media, [k]: url } });
  function setHero(k: string, patch: Partial<{ title: string; sub: string; img: string }>) {
    const h = { ...(data.heroes || {}) }; h[k] = { ...(h[k] || {}), ...patch }; setData({ ...data, heroes: h });
  }
  const blogs = data.blogs || [];
  const setBlog = (i: number, patch: Partial<BlogPost>) => { const b = [...blogs]; b[i] = { ...b[i], ...patch }; setData({ ...data, blogs: b }); };
  const addBlog = () => setData({ ...data, blogs: [{ title: "", category: "", date: today(), excerpt: "", body: "", published: true }, ...blogs] });
  const delBlog = (i: number) => { if (!confirm("Delete this post?")) return; const b = [...blogs]; b.splice(i, 1); setData({ ...data, blogs: b }); };
  const pages = data.pages || [];
  const setPage = (i: number, patch: Partial<CustomPage>) => { const p = [...pages]; p[i] = { ...p[i], ...patch }; setData({ ...data, pages: p }); };
  const addPage = () => setData({ ...data, pages: [{ title: "", desc: "", body: "", menu: "", published: true }, ...pages] });
  const delPage = (i: number) => { if (!confirm("Delete this page?")) return; const p = [...pages]; p.splice(i, 1); setData({ ...data, pages: p }); };
  function addStarters() {
    const have = new Set(pages.map(pageSlug));
    const add = STARTER_PAGES.filter((p) => !have.has(p.slug || ""));
    if (!add.length) { setMsg("Starter pages are already added."); return; }
    setData({ ...data, pages: [...pages, ...add] });
    setMsg(`Added ${add.length} starter page(s). Review them, then press Save.`);
  }
  const settings = data.settings || {};
  const setSetting = (patch: Partial<Settings>) => setData({ ...data, settings: { ...settings, ...patch } });

  async function save() {
    setSaving(true); setMsg("Saving…");
    const r = await saveContent(data);
    setSaving(false);
    if (r.ok) { setMsg("Saved — changes are live."); await refresh(); } else setMsg("Save failed: " + (r.error || ""));
  }

  function exportCsv() {
    const rows = [["Name", "Phone", "City", "Product", "Date"], ...leads.map((l) => [l.name, l.phone, l.city || "", l.product || "", new Date(l.created_at).toLocaleString()])];
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a"); a.href = url; a.download = "sarkaribima-leads.csv"; a.click(); URL.revokeObjectURL(url);
  }

  if (authed === null) return <div className="admin-wrap"><p>Loading…</p></div>;

  if (!authed) {
    return (
      <div className="admin-wrap" style={{ maxWidth: 400, marginTop: "10vh" }}>
        <div className="acard">
          <h2>SarkariBima Admin</h2>
          <div className="sub">Enter your admin password.</div>
          <form onSubmit={doLogin}>
            <div className="fld"><label>Password</label><input type="password" value={pw} onChange={(e) => setPw(e.target.value)} /></div>
            <button className="btn btn-navy" style={{ width: "100%" }}>Sign in</button>
            {authErr && <div style={{ color: "var(--red)", marginTop: 10, fontSize: 13 }}>{authErr}</div>}
          </form>
        </div>
      </div>
    );
  }

  const TABS: [Tab, string][] = [
    ["banners", "Logo & banners"], ["images", "Images & video"], ["blog", `Blog (${blogs.length})`],
    ["pages", `Pages (${pages.length})`], ["settings", "Settings"], ["leads", `Leads (${leads.length})`],
  ];

  return (
    <>
      <div className="admin-top">
        <div style={{ fontWeight: 800 }}>SarkariBima · Admin</div>
        <div style={{ display: "flex", gap: 10 }}>
          <a className="btn btn-ghost" href="/" target="_blank" rel="noreferrer" style={{ padding: "8px 16px" }}>View site ↗</a>
          <button className="btn btn-gold" onClick={doLogout}>Sign out</button>
        </div>
      </div>
      <div className="admin-wrap">
        <div className="atabs">
          {TABS.map(([k, l]) => (<div key={k} className={"atab" + (tab === k ? " active" : "")} onClick={() => { setTab(k); setMsg(""); }}>{l}</div>))}
        </div>

        {/* ---------- LOGO & BANNERS ---------- */}
        {tab === "banners" && (
          <>
            <div className="acard">
              <h2>Logo</h2><div className="sub">Shown in the header of every page.</div>
              <ImageField value={data.logo} onChange={(url) => setData({ ...data, logo: url })} />
            </div>
            {HERO_PAGES.map(([k, label]) => {
              const h = (data.heroes || {})[k] || {};
              return (
                <div className="acard" key={k}>
                  <h2>{label} — banner</h2><div className="sub">Leave the headline/subtext empty to keep the default text.</div>
                  <div className="fld"><label>Headline</label><input value={h.title || ""} onChange={(e) => setHero(k, { title: e.target.value })} /></div>
                  <div className="fld"><label>Subtext</label><input value={h.sub || ""} onChange={(e) => setHero(k, { sub: e.target.value })} /></div>
                  <div className="fld"><label>Banner image (1200×1000)</label><ImageField value={h.img} onChange={(url) => setHero(k, { img: url })} /></div>
                </div>
              );
            })}
          </>
        )}

        {/* ---------- IMAGES & VIDEO ---------- */}
        {tab === "images" && (
          <>
            <div className="acard">
              <h2>Homepage video</h2>
              <div className="sub">Paste a YouTube link (upload your video to YouTube as “Unlisted”, then copy the link). A direct .mp4 link also works.</div>
              <div className="fld"><input placeholder="https://www.youtube.com/watch?v=…" value={data.video || ""} onChange={(e) => setData({ ...data, video: e.target.value })} /></div>
            </div>
            {slotGroups().map((g, gi) => (
              <details className="agroup" key={g.id} open={gi < 2}>
                <summary>{g.title} <span className="pill">{g.slots.filter((s) => media[s.key]).length}/{g.slots.length} added</span></summary>
                <div className="hint">{g.hint}</div>
                <div className="slotgrid">
                  {g.slots.map((s) => (
                    <div className="slotcard" key={s.key}>
                      <div className="sl">{s.label}</div>
                      <ImageField small value={media[s.key]} onChange={(url) => setMedia(s.key, url)} />
                    </div>
                  ))}
                </div>
              </details>
            ))}
          </>
        )}

        {/* ---------- BLOG ---------- */}
        {tab === "blog" && (
          <div className="acard">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              <div><h2>Blog posts</h2><div className="sub" style={{ marginBottom: 0 }}>Each post gets its own page at /blog/post-name and appears on the homepage.</div></div>
              <button className="btn btn-gold" onClick={addBlog}>+ New post</button>
            </div>
            <div style={{ marginTop: 16 }}>
              {blogs.length === 0 && <p style={{ fontSize: 14, color: "var(--muted)" }}>No posts yet. Press “New post”.</p>}
              {blogs.map((b, i) => (
                <details className="agroup" key={i} open={!b.title}>
                  <summary>{b.title || "(untitled post)"} <span className={"pill" + (isLive(b) ? " live" : "")}>{isLive(b) ? "Published" : "Draft"}</span></summary>
                  <div style={{ marginTop: 14 }}>
                    <div className="fld"><label>Title</label><input value={b.title} onChange={(e) => setBlog(i, { title: e.target.value })} /></div>
                    <div className="fld"><label>Web address (auto from title if empty)</label>
                      <input value={b.slug || ""} placeholder={slugText(b.title)} onChange={(e) => setBlog(i, { slug: slugText(e.target.value) })} />
                      <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 4 }}>/blog/{b.slug || slugText(b.title) || "…"}</div>
                    </div>
                    <div className="fld"><div className="two">
                      <div><label>Category</label><input value={b.category || ""} onChange={(e) => setBlog(i, { category: e.target.value })} /></div>
                      <div><label>Date</label><input value={b.date || ""} onChange={(e) => setBlog(i, { date: e.target.value })} /></div>
                    </div></div>
                    <div className="fld"><label>Short summary (shown on cards; also used for Google)</label><input value={b.excerpt || ""} onChange={(e) => setBlog(i, { excerpt: e.target.value })} /></div>
                    <div className="fld"><label>Cover image (1200×750)</label><ImageField value={b.img} onChange={(url) => setBlog(i, { img: url })} /></div>
                    <div className="fld"><label>Article text</label>
                      <textarea style={{ minHeight: 260 }} value={b.body || ""} onChange={(e) => setBlog(i, { body: e.target.value })} />
                      <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 4 }}>{FORMAT_HELP}</div>
                    </div>
                    <div className="fld"><label>Google description (optional, ~150 characters)</label><input value={b.metaDesc || ""} onChange={(e) => setBlog(i, { metaDesc: e.target.value })} /></div>
                    <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
                      <label style={{ fontSize: 14, display: "flex", gap: 8, alignItems: "center" }}>
                        <input type="checkbox" checked={isLive(b)} onChange={(e) => setBlog(i, { published: e.target.checked })} /> Published
                      </label>
                      <a className="abtn" href={`/blog/${postSlug(b)}`} target="_blank" rel="noreferrer">View live ↗ (after saving)</a>
                      <button className="abtn danger" onClick={() => delBlog(i)}>Delete</button>
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </div>
        )}

        {/* ---------- PAGES ---------- */}
        {tab === "pages" && (
          <div className="acard">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              <div><h2>Pages</h2><div className="sub" style={{ marginBottom: 0 }}>Create any page (About, Business Insurance, Offers…). It opens at /p/page-name.</div></div>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="abtn" onClick={addStarters}>Add starter pages</button>
                <button className="btn btn-gold" onClick={addPage}>+ New page</button>
              </div>
            </div>
            <div style={{ fontSize: 12.5, color: "var(--muted)", margin: "10px 0 0" }}>“Starter pages” adds drafts of About, Contact, Claim Help, Privacy Policy, Terms and Disclaimer. Edit them and have the legal ones checked by a professional.</div>
            <div style={{ marginTop: 16 }}>
              {pages.length === 0 && <p style={{ fontSize: 14, color: "var(--muted)" }}>No pages yet.</p>}
              {pages.map((p, i) => (
                <details className="agroup" key={i} open={!p.title}>
                  <summary>{p.title || "(untitled page)"} <span className={"pill" + (isLive(p) ? " live" : "")}>{isLive(p) ? "Published" : "Draft"}</span></summary>
                  <div style={{ marginTop: 14 }}>
                    <div className="fld"><label>Page title</label><input value={p.title} onChange={(e) => setPage(i, { title: e.target.value })} /></div>
                    <div className="fld"><label>Web address (auto from title if empty)</label>
                      <input value={p.slug || ""} placeholder={slugText(p.title)} onChange={(e) => setPage(i, { slug: slugText(e.target.value) })} />
                      <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 4 }}>/p/{p.slug || slugText(p.title) || "…"}</div>
                    </div>
                    <div className="fld"><label>Google description (~150 characters)</label><input value={p.desc || ""} onChange={(e) => setPage(i, { desc: e.target.value })} /></div>
                    <div className="fld"><label>Top image (optional)</label><ImageField value={p.img} onChange={(url) => setPage(i, { img: url })} /></div>
                    <div className="fld"><label>Page text</label>
                      <textarea style={{ minHeight: 260 }} value={p.body || ""} onChange={(e) => setPage(i, { body: e.target.value })} />
                      <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 4 }}>{FORMAT_HELP} — You can also use {"{{phone}} {{email}} {{address}} {{irdai}}"}; they fill in from Settings.</div>
                    </div>
                    <div className="fld"><label>Show a link in the footer under</label>
                      <select value={p.menu || ""} onChange={(e) => setPage(i, { menu: e.target.value as CustomPage["menu"] })}>
                        <option value="">Nowhere</option><option value="company">Company</option><option value="legal">Legal</option>
                      </select>
                    </div>
                    <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
                      <label style={{ fontSize: 14, display: "flex", gap: 8, alignItems: "center" }}>
                        <input type="checkbox" checked={isLive(p)} onChange={(e) => setPage(i, { published: e.target.checked })} /> Published
                      </label>
                      <a className="abtn" href={`/p/${pageSlug(p)}`} target="_blank" rel="noreferrer">View live ↗ (after saving)</a>
                      <button className="abtn danger" onClick={() => delPage(i)}>Delete</button>
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </div>
        )}

        {/* ---------- SETTINGS ---------- */}
        {tab === "settings" && (
          <div className="acard">
            <h2>Business details</h2><div className="sub">Used in the header, footer, call/WhatsApp buttons and your policy pages.</div>
            <div className="fld"><label>IRDAI broker registration / licence number</label><input value={settings.irdai || ""} onChange={(e) => setSetting({ irdai: e.target.value })} /></div>
            <div className="fld"><label>Phone number (shown in header & footer, call button)</label><input placeholder="+91 98XXXXXXXX" value={settings.phone || ""} onChange={(e) => setSetting({ phone: e.target.value })} /></div>
            <div className="fld"><label>WhatsApp number (digits only, for the chat button)</label><input placeholder="98XXXXXXXX" value={settings.whatsapp || ""} onChange={(e) => setSetting({ whatsapp: e.target.value })} /></div>
            <div className="fld"><label>Email</label><input value={settings.email || ""} onChange={(e) => setSetting({ email: e.target.value })} /></div>
            <div className="fld"><label>Registered office address</label><textarea style={{ minHeight: 80 }} value={settings.address || ""} onChange={(e) => setSetting({ address: e.target.value })} /></div>
          </div>
        )}

        {/* ---------- LEADS ---------- */}
        {tab === "leads" && (
          <div className="acard">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <h2>Leads</h2>
              <div><button className="atab" onClick={refresh}>Refresh</button> <button className="btn btn-gold" onClick={exportCsv}>Export CSV</button></div>
            </div>
            {leads.length === 0 ? <p style={{ fontSize: 14, color: "var(--muted)" }}>No leads yet.</p> : (
              <div style={{ overflowX: "auto" }}>
                <table className="leadtbl">
                  <thead><tr><th>Name</th><th>Phone</th><th>City</th><th>Product</th><th>Date</th></tr></thead>
                  <tbody>
                    {leads.map((l) => (<tr key={l.id}><td>{l.name}</td><td><a href={`tel:${l.phone}`}>{l.phone}</a></td><td>{l.city}</td><td>{l.product}</td><td>{new Date(l.created_at).toLocaleString()}</td></tr>))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {tab !== "leads" && (
          <div style={{ position: "sticky", bottom: 0, background: "#fff", borderTop: "1px solid var(--line)", padding: "16px 0", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 13, color: "var(--teal)", fontWeight: 600 }}>{msg}</span>
            <button className="btn btn-gold" onClick={save} disabled={saving}>{saving ? "Saving…" : "Save changes"}</button>
          </div>
        )}
      </div>
    </>
  );
}
