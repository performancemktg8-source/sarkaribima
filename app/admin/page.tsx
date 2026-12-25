"use client";
import { useEffect, useState } from "react";
import { login, logout, loadAdminData, saveContent } from "@/app/actions";
import { SiteContent, BlogPost } from "@/lib/content";
import type { Lead } from "@/lib/db";

const HERO_PAGES: [string, string][] = [
  ["index", "Homepage"], ["car", "Car insurance"], ["bike", "Bike insurance"],
  ["health", "Health insurance"], ["life", "Life insurance"], ["travel", "Travel insurance"],
];

async function uploadImage(file: File): Promise<string> {
  const fd = new FormData();
  fd.append("file", file);
  const res = await fetch("/api/upload", { method: "POST", body: fd });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || "Upload failed");
  return json.url as string;
}

function ImageField({ value, onChange }: { value?: string; onChange: (url: string) => void }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  return (
    <div>
      {value && <img src={value} alt="" style={{ height: 60, borderRadius: 8, marginBottom: 8 }} />}
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        <input type="file" accept="image/*" onChange={async (e) => {
          const f = e.target.files?.[0]; if (!f) return;
          setBusy(true); setErr("");
          try { onChange(await uploadImage(f)); } catch (e) { setErr((e as Error).message); } finally { setBusy(false); }
        }} />
        {busy && <span style={{ fontSize: 12, color: "var(--muted)" }}>Uploading…</span>}
      </div>
      <input style={{ marginTop: 8 }} placeholder="…or paste an image URL" value={value || ""} onChange={(e) => onChange(e.target.value)} />
      {err && <div style={{ color: "var(--red)", fontSize: 12, marginTop: 6 }}>{err} — you can paste an image URL instead.</div>}
    </div>
  );
}

export default function Admin() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [email] = useState(""); const [pw, setPw] = useState(""); const [authErr, setAuthErr] = useState("");
  const [tab, setTab] = useState<"content" | "leads">("content");
  const [data, setData] = useState<SiteContent>({ logo: null, heroes: {}, blogs: [] });
  const [leads, setLeads] = useState<Lead[]>([]);
  const [msg, setMsg] = useState("");

  async function refresh() {
    const r = await loadAdminData();
    if (r.ok) { setAuthed(true); setData(r.content || { logo: null, heroes: {}, blogs: [] }); setLeads(r.leads || []); }
    else setAuthed(false);
  }
  useEffect(() => { refresh(); }, []);

  async function doLogin(e: React.FormEvent) {
    e.preventDefault(); setAuthErr("");
    const r = await login(pw);
    if (r.ok) refresh(); else setAuthErr(r.error || "Login failed");
  }
  async function doLogout() { await logout(); setAuthed(false); }

  function ensureHero(k: string) { const h = { ...(data.heroes || {}) }; if (!h[k]) h[k] = {}; return h; }
  function setHero(k: string, patch: Partial<{ title: string; sub: string; img: string }>) {
    const h = ensureHero(k); h[k] = { ...h[k], ...patch }; setData({ ...data, heroes: h });
  }
  function setBlog(i: number, patch: Partial<BlogPost>) { const b = [...(data.blogs || [])]; b[i] = { ...b[i], ...patch }; setData({ ...data, blogs: b }); }
  function addBlog() { setData({ ...data, blogs: [...(data.blogs || []), { title: "", category: "", date: "", excerpt: "" }] }); }
  function delBlog(i: number) { const b = [...(data.blogs || [])]; b.splice(i, 1); setData({ ...data, blogs: b }); }

  async function save() {
    setMsg("Saving…");
    const r = await saveContent(data);
    setMsg(r.ok ? "Saved! Refresh the site to see changes." : "Save failed: " + (r.error || ""));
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
          <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 14 }}>Set this password in your environment variable <code>ADMIN_PASSWORD</code>.</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="admin-top">
        <div style={{ fontWeight: 800 }}>SarkariBima · Admin</div>
        <button className="btn btn-gold" onClick={doLogout}>Sign out</button>
      </div>
      <div className="admin-wrap">
        <div className="atabs">
          <div className={"atab" + (tab === "content" ? " active" : "")} onClick={() => setTab("content")}>Content</div>
          <div className={"atab" + (tab === "leads" ? " active" : "")} onClick={() => setTab("leads")}>Leads ({leads.length})</div>
        </div>

        {tab === "content" && (
          <>
            <div className="acard">
              <h2>Logo</h2><div className="sub">Shown in the header of every page.</div>
              <ImageField value={data.logo || undefined} onChange={(url) => setData({ ...data, logo: url })} />
            </div>

            {HERO_PAGES.map(([k, label]) => {
              const h = (data.heroes || {})[k] || {};
              return (
                <div className="acard" key={k}>
                  <h2>{label} — banner</h2>
                  <div className="fld"><label>Headline</label><input value={h.title || ""} onChange={(e) => setHero(k, { title: e.target.value })} /></div>
                  <div className="fld"><label>Subtext</label><input value={h.sub || ""} onChange={(e) => setHero(k, { sub: e.target.value })} /></div>
                  <div className="fld"><label>Banner image</label><ImageField value={h.img} onChange={(url) => setHero(k, { img: url })} /></div>
                </div>
              );
            })}

            <div className="acard">
              <h2>Blog posts</h2><div className="sub">Shown in the homepage blog section.</div>
              {(data.blogs || []).map((b, i) => (
                <div key={i} style={{ border: "1px solid var(--line)", borderRadius: 10, padding: 14, marginBottom: 12 }}>
                  <div className="fld"><label>Title</label><input value={b.title} onChange={(e) => setBlog(i, { title: e.target.value })} /></div>
                  <div className="fld"><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    <div><label>Category</label><input value={b.category || ""} onChange={(e) => setBlog(i, { category: e.target.value })} /></div>
                    <div><label>Date</label><input value={b.date || ""} onChange={(e) => setBlog(i, { date: e.target.value })} /></div>
                  </div></div>
                  <div className="fld"><label>Summary</label><input value={b.excerpt || ""} onChange={(e) => setBlog(i, { excerpt: e.target.value })} /></div>
                  <div className="fld"><label>Cover image</label><ImageField value={b.img} onChange={(url) => setBlog(i, { img: url })} /></div>
                  <button className="atab" onClick={() => delBlog(i)}>Delete post</button>
                </div>
              ))}
              <button className="atab" onClick={addBlog}>+ Add post</button>
            </div>

            <div style={{ position: "sticky", bottom: 0, background: "#fff", borderTop: "1px solid var(--line)", padding: "16px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 13, color: "var(--teal)", fontWeight: 600 }}>{msg}</span>
              <button className="btn btn-gold" onClick={save}>Save changes</button>
            </div>
          </>
        )}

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
                    {leads.map((l) => (<tr key={l.id}><td>{l.name}</td><td>{l.phone}</td><td>{l.city}</td><td>{l.product}</td><td>{new Date(l.created_at).toLocaleString()}</td></tr>))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
