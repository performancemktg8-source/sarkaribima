"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { fetchSiteContent, saveSiteContent, SiteContent, BlogPost } from "@/lib/content";

const HERO_PAGES: [string, string][] = [
  ["index", "Homepage"], ["car", "Car insurance"], ["bike", "Bike insurance"],
  ["health", "Health insurance"], ["life", "Life insurance"], ["travel", "Travel insurance"],
];

type Lead = { id: number; name: string; phone: string; city: string; product: string; created_at: string };

async function uploadImage(file: File): Promise<string> {
  if (!supabase) throw new Error("Supabase not configured");
  const ext = file.name.split(".").pop() || "jpg";
  const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const { error } = await supabase.storage.from("media").upload(path, file);
  if (error) throw error;
  return supabase.storage.from("media").getPublicUrl(path).data.publicUrl;
}

export default function Admin() {
  const [session, setSession] = useState<boolean | null>(null);
  const [email, setEmail] = useState(""); const [pw, setPw] = useState(""); const [authErr, setAuthErr] = useState("");
  const [tab, setTab] = useState<"content" | "leads">("content");
  const [data, setData] = useState<SiteContent>({ logo: null, heroes: {}, blogs: [] });
  const [leads, setLeads] = useState<Lead[]>([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (!supabase) { setSession(false); return; }
    supabase.auth.getSession().then(({ data }) => setSession(!!data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(!!s));
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) {
      fetchSiteContent().then((c) => setData({ logo: c.logo || null, heroes: c.heroes || {}, blogs: c.blogs || [] }));
      loadLeads();
    }
  }, [session]);

  async function login(e: React.FormEvent) {
    e.preventDefault(); setAuthErr("");
    if (!supabase) { setAuthErr("Supabase is not configured yet. Add your .env.local keys."); return; }
    const { error } = await supabase.auth.signInWithPassword({ email, password: pw });
    if (error) setAuthErr(error.message);
  }
  async function logout() { if (supabase) await supabase.auth.signOut(); }

  async function loadLeads() {
    if (!supabase) return;
    const { data } = await supabase.from("leads").select("*").order("created_at", { ascending: false });
    if (data) setLeads(data as Lead[]);
  }

  function ensureHero(k: string) { const h = { ...(data.heroes || {}) }; if (!h[k]) h[k] = {}; return h; }

  async function onHeroImg(k: string, file?: File) {
    if (!file) return; setMsg("Uploading…");
    try { const url = await uploadImage(file); const h = ensureHero(k); h[k] = { ...h[k], img: url }; setData({ ...data, heroes: h }); setMsg("Uploaded (remember to Save)."); }
    catch (err: unknown) { setMsg("Upload failed: " + (err instanceof Error ? err.message : "error")); }
  }
  async function onLogo(file?: File) {
    if (!file) return; setMsg("Uploading…");
    try { const url = await uploadImage(file); setData({ ...data, logo: url }); setMsg("Uploaded (remember to Save)."); }
    catch (err: unknown) { setMsg("Upload failed: " + (err instanceof Error ? err.message : "error")); }
  }
  async function onBlogImg(i: number, file?: File) {
    if (!file) return; setMsg("Uploading…");
    try { const url = await uploadImage(file); const blogs = [...(data.blogs || [])]; blogs[i] = { ...blogs[i], img: url }; setData({ ...data, blogs }); setMsg("Uploaded (remember to Save)."); }
    catch (err: unknown) { setMsg("Upload failed: " + (err instanceof Error ? err.message : "error")); }
  }
  function setBlog(i: number, patch: Partial<BlogPost>) { const blogs = [...(data.blogs || [])]; blogs[i] = { ...blogs[i], ...patch }; setData({ ...data, blogs }); }
  function addBlog() { setData({ ...data, blogs: [...(data.blogs || []), { title: "", category: "", date: "", excerpt: "" }] }); }
  function delBlog(i: number) { const blogs = [...(data.blogs || [])]; blogs.splice(i, 1); setData({ ...data, blogs }); }

  async function save() {
    setMsg("Saving…");
    try { await saveSiteContent(data); setMsg("Saved! Refresh the site to see changes."); }
    catch (err: unknown) { setMsg("Save failed: " + (err instanceof Error ? err.message : "error")); }
  }

  function exportCsv() {
    const rows = [["Name", "Phone", "City", "Product", "Date"], ...leads.map((l) => [l.name, l.phone, l.city, l.product, new Date(l.created_at).toLocaleString()])];
    const csv = rows.map((r) => r.map((c) => `"${String(c || "").replace(/"/g, '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a"); a.href = url; a.download = "sarkaribima-leads.csv"; a.click(); URL.revokeObjectURL(url);
  }

  if (session === null) return <div className="admin-wrap"><p>Loading…</p></div>;

  if (!session) {
    return (
      <div className="admin-wrap" style={{ maxWidth: 400, marginTop: "10vh" }}>
        <div className="acard">
          <h2>SarkariBima Admin</h2>
          <div className="sub">Sign in with your admin email and password.</div>
          <form onSubmit={login}>
            <div className="fld"><label>Email</label><input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></div>
            <div className="fld"><label>Password</label><input type="password" value={pw} onChange={(e) => setPw(e.target.value)} /></div>
            <button className="btn btn-navy" style={{ width: "100%" }}>Sign in</button>
            {authErr && <div className="err" style={{ color: "var(--red)", marginTop: 10, fontSize: 13 }}>{authErr}</div>}
          </form>
          <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 14 }}>Create this admin user in your Supabase dashboard → Authentication → Users.</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="admin-top">
        <div style={{ fontWeight: 800 }}>SarkariBima · Admin</div>
        <button className="btn btn-gold" onClick={logout}>Sign out</button>
      </div>
      <div className="admin-wrap">
        <div className="atabs">
          <div className={"atab" + (tab === "content" ? " active" : "")} onClick={() => setTab("content")}>Content</div>
          <div className={"atab" + (tab === "leads" ? " active" : "")} onClick={() => { setTab("leads"); loadLeads(); }}>Leads ({leads.length})</div>
        </div>

        {tab === "content" && (
          <>
            <div className="acard">
              <h2>Logo</h2><div className="sub">Shown in the header of every page.</div>
              {data.logo && <img src={data.logo} alt="" style={{ height: 50, marginBottom: 10 }} />}
              <input type="file" accept="image/*" onChange={(e) => onLogo(e.target.files?.[0])} />
              {data.logo && <button className="atab" style={{ marginLeft: 10 }} onClick={() => setData({ ...data, logo: null })}>Remove</button>}
            </div>

            {HERO_PAGES.map(([k, label]) => {
              const h = (data.heroes || {})[k] || {};
              return (
                <div className="acard" key={k}>
                  <h2>{label} — banner</h2>
                  <div className="fld"><label>Headline</label><input value={h.title || ""} onChange={(e) => { const hs = ensureHero(k); hs[k] = { ...hs[k], title: e.target.value }; setData({ ...data, heroes: hs }); }} /></div>
                  <div className="fld"><label>Subtext</label><input value={h.sub || ""} onChange={(e) => { const hs = ensureHero(k); hs[k] = { ...hs[k], sub: e.target.value }; setData({ ...data, heroes: hs }); }} /></div>
                  <div className="fld"><label>Banner image</label>
                    {h.img && <img src={h.img} alt="" style={{ height: 60, borderRadius: 8, marginBottom: 8 }} />}
                    <input type="file" accept="image/*" onChange={(e) => onHeroImg(k, e.target.files?.[0])} />
                  </div>
                </div>
              );
            })}

            <div className="acard">
              <h2>Blog posts</h2><div className="sub">Shown in the homepage blog section.</div>
              {(data.blogs || []).map((b, i) => (
                <div key={i} style={{ border: "1px solid var(--line)", borderRadius: 10, padding: 14, marginBottom: 12 }}>
                  <div className="fld"><label>Title</label><input value={b.title} onChange={(e) => setBlog(i, { title: e.target.value })} /></div>
                  <div className="fld two" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    <div><label>Category</label><input value={b.category || ""} onChange={(e) => setBlog(i, { category: e.target.value })} /></div>
                    <div><label>Date</label><input value={b.date || ""} onChange={(e) => setBlog(i, { date: e.target.value })} /></div>
                  </div>
                  <div className="fld"><label>Summary</label><input value={b.excerpt || ""} onChange={(e) => setBlog(i, { excerpt: e.target.value })} /></div>
                  <div className="fld"><label>Cover image</label>
                    {b.img && <img src={b.img} alt="" style={{ height: 60, borderRadius: 8, marginBottom: 8 }} />}
                    <input type="file" accept="image/*" onChange={(e) => onBlogImg(i, e.target.files?.[0])} />
                  </div>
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
              <div><button className="atab" onClick={loadLeads}>Refresh</button> <button className="btn btn-gold" onClick={exportCsv}>Export CSV</button></div>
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
