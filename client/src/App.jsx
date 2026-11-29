import { useEffect, useState } from "react";
import { profile as PROFILE, projects as PROJECTS } from "./data.js";

function useApi(url) {
  const [state, set] = useState({ data: null, error: null, loading: true });
  useEffect(() => {
    let on = true;
    fetch(url)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("Yüklenemedi"))))
      .then((data) => on && set({ data, error: null, loading: false }))
      .catch((error) => on && set({ data: null, error, loading: false }));
    return () => {
      on = false;
    };
  }, [url]);
  return state;
}

function useTypewriter(words) {
  const [text, setText] = useState("");
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setText(words[0]);
    let w = 0, i = 0, del = false, t;
    const tick = () => {
      const word = words[w];
      i += del ? -1 : 1;
      setText(word.slice(0, i));
      let d = del ? 35 : 80;
      if (!del && i === word.length) { del = true; d = 1500; }
      else if (del && i === 0) { del = false; w = (w + 1) % words.length; d = 350; }
      t = setTimeout(tick, d);
    };
    t = setTimeout(tick, 700);
    return () => clearTimeout(t);
  }, []);
  return text;
}

function useFx(dep) {
  useEffect(() => {
    const root = document.documentElement;
    const move = (e) => {
      root.style.setProperty("--mx", e.clientX + "px");
      root.style.setProperty("--my", e.clientY + "px");
      root.style.setProperty("--px", ((e.clientX / innerWidth - 0.5) * 2).toFixed(3));
      root.style.setProperty("--py", ((e.clientY / innerHeight - 0.5) * 2).toFixed(3));
    };
    let raf = 0;
    const scroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const h = root.scrollHeight - innerHeight;
        root.style.setProperty("--progress", h > 0 ? scrollY / h : 0);
        root.style.setProperty("--sy", scrollY);
      });
    };
    addEventListener("pointermove", move);
    addEventListener("scroll", scroll, { passive: true });
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("scroll", scroll);
    };
  }, []);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    document
      .querySelectorAll(".section > *, .proj, .repos li, .timeline > li, .skills > div, .edu li")
      .forEach((el) => el.classList.add("reveal"));
    document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [dep]);
}

const STACK = ["Python", "Django", "React", "Vite", "JavaScript", "Node.js", "Express", "MongoDB", "SQLite", "REST API", "JWT", "Git"];
function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="track">
        {[...STACK, ...STACK].map((x, i) => (
          <span key={i}>{x}</span>
        ))}
      </div>
    </div>
  );
}

// Listenin en başında görünecek repolar (GitHub'daki adıyla yaz)
const FEATURED_REPOS = ["React-BlogWebSite", "Vite-React-e-commerce-website-BACK-END"];
// Listede görünmesini istemediğin repolar (CV ve profil repoları)
const HIDDEN_REPOS = ["sancarhan", "portfoy", "portofoy"];
// Kısa açıklamalar (repo adı küçük harfle yazılır)
const REPO_NOTES = {
  "react-blogwebsite": "React ve Vite ile blog sitesi: yazı paylaşma, kategori filtreleme ve yapay zeka destekli yazı ekleme.",
  "vite-react-e-commerce-website-back-end": "React e-ticaret sitesinin back-end tarafı: ürün ve kategori verilerini sunan API.",
  "react-e-book": "React ile geliştirilmiş e-kitap uygulaması.",
  "react-sosyalmedyauygulamas-": "React ile geliştirilmiş sosyal medya uygulaması.",
  "ai-fitness-app": "Yapay zeka destekli fitness uygulaması, TypeScript ile.",
  "ai-thumbnail-olusturma-araci-react": "React ile yapay zeka destekli thumbnail oluşturma aracı.",
  "vite-reactara-kiralama": "React (Vite) ve Node.js ile araç kiralama platformu: JWT ile giriş, araç listeleme ve rezervasyon.",
  "react-jobportal": "React ile iş ilanları ve başvuru platformu.",
};
const note = (name, fallback) => REPO_NOTES[name.toLowerCase()] || fallback;

function useRepos(user) {
  const [state, set] = useState({ data: null, error: null, loading: true });
  useEffect(() => {
    let on = true;
    fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("GitHub"))))
      .then((list) => {
        const featured = FEATURED_REPOS.map((n) => n.toLowerCase());
        const rank = (x) => {
          const i = featured.indexOf(x.name.toLowerCase());
          return i === -1 ? 99 : i;
        };
        const data = list
          .filter((x) => !x.fork && !HIDDEN_REPOS.includes(x.name.toLowerCase()))
          .sort((a, b) => rank(a) - rank(b))
          .slice(0, 10)
          .map((x) => ({
            name: x.name,
            description: note(x.name, x.description),
            url: x.html_url,
            language: x.language,
            pushedAt: x.pushed_at,
          }));
        on && set({ data, error: null, loading: false });
      })
      .catch(
        () =>
          on &&
          set({
            data: FEATURED_REPOS.map((name) => ({
              name,
              description: note(name, null),
              url: `https://github.com/${user}/${name}`,
              language: null,
              pushedAt: null,
            })),
            error: null,
            loading: false,
          })
      );
    return () => {
      on = false;
    };
  }, [user]);
  return state;
}

const NAV = [
  ["hakkimda", "Hakkımda"],
  ["projeler", "Projeler"],
  ["github", "GitHub"],
  ["iletisim", "İletişim"],
];

function Header({ p }) {
  return (
    <header className="header">
      <a href="#top" className="brand">
        {p ? p.name : "Oğuzhan Sancar"}
      </a>
      <nav aria-label="Ana menü">
        {NAV.map(([id, label]) => (
          <a key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}

function JsonCard({ p }) {
  const rows = [
    ["name", p.name],
    ["title", p.title],
    ["focus", p.focus],
    ["location", p.location],
    ["open_to", p.openTo],
    ["status", "available"],
  ];
  const val = (v) =>
    Array.isArray(v) ? (
      <>
        [{v.map((x, i) => (
          <span key={x}>
            <span className="s">"{x}"</span>
            {i < v.length - 1 ? ", " : ""}
          </span>
        ))}]
      </>
    ) : (
      <span className="s">"{v}"</span>
    );
  return (
    <figure
      className="code"
      aria-label="Profil özeti"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        e.currentTarget.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
      }}
      onPointerLeave={(e) => (e.currentTarget.style.transform = "")}
    >
      <figcaption>
        <span className="get">JSON</span> profil.json <span className="ok">hazır</span>
      </figcaption>
      <pre>
        <code>
          <span className="line" style={{ "--i": 0 }}>{"{"}</span>
          {rows.map(([k, v], i) => (
            <span className="line" style={{ "--i": i + 1 }} key={k}>
              {"  "}
              <span className="k">"{k}"</span>: {val(v)}
              {i < rows.length - 1 ? "," : ""}
            </span>
          ))}
          <span className="line" style={{ "--i": rows.length + 1 }}>{"}"}</span>
        </code>
      </pre>
    </figure>
  );
}

function Hero({ p }) {
  const role = useTypewriter(["Django geliştiricisi", "React geliştiricisi", "full-stack yazılımcı", "REST API tasarımcısı"]);
  return (
    <section className="hero" id="top">
      <div className="hero-text">
        <p className="hello"><span className="pulse" />Yeni projelere ve ekiplere açığım</p>
        <h1>
          Fikri çalışan <span className="grad">ürüne dönüştürüyorum.</span>
        </h1>
        <p className="role">
          Ben Oğuzhan, <span className="typed">{role}</span>
          <i className="caret" />
        </p>
        <p className="lead">
          Manisa'dan, web uygulamalarını arka uçtan arayüze kadar kuruyorum. Junior backend ve full-stack rollerinde
          ekibe katılmak istiyorum.
        </p>
        <div className="actions">
          <a className="btn primary" href="#iletisim">
            Bana yaz
          </a>
          <a className="btn" href={p?.cv || "/Oguzhan_Sancar_CV.pdf"} download>
            CV'yi indir
          </a>
          <a className="btn ghost" href={p?.github || "https://github.com/sancarhan"} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
      <div className="stage">
        <div className="portrait" style={{ "--d": 10, "--s": -0.05 }}>
          <img src="/profile.png" alt="Oğuzhan Sancar" width="460" height="460" />
        </div>
        {[["Django", "f1", 34, -0.14], ["React", "f2", -42, -0.1], ["REST API", "f3", 26, -0.2], ["Python", "f4", -30, -0.07]].map(([t, c, d, sp]) => (
          <span key={t} className={`float ${c}`} style={{ "--d": d, "--s": sp }}>
            <b>{t}</b>
          </span>
        ))}
        <div className="card-wrap" style={{ "--d": -18, "--s": 0.04 }}>
          <JsonCard p={p} />
        </div>
      </div>
    </section>
  );
}

function About({ p }) {
  return (
    <section id="hakkimda" className="section">
      <h2>Hakkımda</h2>
      <div className="about">
        <div>
          <p className="big">{p.about}</p>
          <h3>Beceriler</h3>
          <dl className="skills">
            {p.skills.map((s) => (
              <div key={s.group}>
                <dt>{s.group}</dt>
                <dd>
                  {s.items.map((i) => (
                    <span className="chip" key={i}>
                      {i}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h3>Yol haritam</h3>
          <ol className="timeline">
            {p.experience.map((e) => (
              <li key={e.role}>
                <time>{e.period}</time>
                <strong>{e.role}</strong>
                <span className="org">{e.org}</span>
                <ul>
                  {e.points.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <h3>Eğitim</h3>
          <ul className="edu">
            {p.education.map((e) => (
              <li key={e.name}>
                <time>{e.period}</time>
                <span>
                  <strong>{e.name}</strong>, {e.detail}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Projects({ list, github }) {
  return (
    <section id="projeler" className="section">
      <h2>Projeler</h2>
      <ul className="projects">
        {list.map((pr) => (
          <li key={pr.id} className={pr.featured ? "proj featured" : "proj"}>
            <div>
              <h3>{pr.title}</h3>
              <p>{pr.summary}</p>
            </div>
            <div className="tags">
              {pr.tags.map((t) => (
                <span className="chip" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <p className="note">
        Kodların hepsi <a href={github} target="_blank" rel="noreferrer">GitHub profilimde</a>.
      </p>
    </section>
  );
}

const ago = (d) => {
  const days = Math.floor((Date.now() - new Date(d)) / 86400000);
  if (days < 1) return "bugün";
  if (days < 30) return `${days} gün önce`;
  if (days < 365) return `${Math.floor(days / 30)} ay önce`;
  return `${Math.floor(days / 365)} yıl önce`;
};

function Github({ profile }) {
  const { data, error, loading } = useRepos(profile.githubUser);
  return (
    <section id="github" className="section">
      <h2>GitHub'da son çalıştıklarım</h2>
      {loading && <p className="note">Repolar yükleniyor…</p>}
      {error && (
        <p className="note">
          Repolar şu an yüklenemedi. <a href={profile.github}>GitHub profilime</a> doğrudan bakabilirsin.
        </p>
      )}
      {data && data.length === 0 && <p className="note">Henüz herkese açık repo yok.</p>}
      {data && (
        <ul className="repos">
          {data.map((r) => (
            <li key={r.name}>
              <a href={r.url} target="_blank" rel="noreferrer">
                <strong>{r.name}</strong>
                <span className="desc">{r.description || "Açıklama eklenmemiş"}</span>
                <span className="meta">
                  {r.language && <span>{r.language}</span>}
                  {r.pushedAt && <span>{ago(r.pushedAt)}</span>}
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function Contact({ p }) {
  const [f, setF] = useState({ name: "", email: "", message: "", website: "" });
  const [st, setSt] = useState({ status: "idle", errors: {}, msg: "" });
  const on = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setSt({ status: "sending", errors: {}, msg: "" });
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(f),
      });
      const j = await r.json();
      if (!r.ok) return setSt({ status: "error", errors: j.errors || {}, msg: j.error || "Gönderilemedi." });
      setF({ name: "", email: "", message: "", website: "" });
      setSt({ status: "ok", errors: {}, msg: "Mesajın bana ulaştı. En kısa sürede dönerim." });
    } catch {
      setSt({ status: "error", errors: {}, msg: "Sunucuya ulaşılamadı. Doğrudan e-posta da atabilirsin." });
    }
  }

  return (
    <section id="iletisim" className="section contact">
      <div>
        <h2>Birlikte bir şey yapalım</h2>
        <p className="big">İş fırsatı, proje ya da sadece bir soru için yazabilirsin.</p>
        <ul className="links">
          {p.email && (
            <li>
              <a href={`mailto:${p.email}`}>{p.email}</a>
            </li>
          )}
          {p.phone && (
            <li>
              <a href={`tel:${p.phone.replace(/\s/g, "")}`}>{p.phone}</a>
            </li>
          )}
          {p.github && (
            <li>
              <a href={p.github} target="_blank" rel="noreferrer">github.com/{p.githubUser}</a>
            </li>
          )}
        </ul>
      </div>
      <form onSubmit={submit} noValidate>
        <label>
          Adın
          <input value={f.name} onChange={on("name")} autoComplete="name" aria-invalid={!!st.errors.name} />
          {st.errors.name && <small role="alert">{st.errors.name}</small>}
        </label>
        <label>
          E-posta
          <input type="email" value={f.email} onChange={on("email")} autoComplete="email" aria-invalid={!!st.errors.email} />
          {st.errors.email && <small role="alert">{st.errors.email}</small>}
        </label>
        <label>
          Mesajın
          <textarea rows="5" value={f.message} onChange={on("message")} aria-invalid={!!st.errors.message} />
          {st.errors.message && <small role="alert">{st.errors.message}</small>}
        </label>
        <input className="hp" tabIndex="-1" autoComplete="off" aria-hidden="true" value={f.website} onChange={on("website")} />
        <button className="btn primary" disabled={st.status === "sending"}>
          {st.status === "sending" ? "Gönderiliyor…" : "Mesajı gönder"}
        </button>
        {st.msg && (
          <p className={st.status === "ok" ? "form-msg ok" : "form-msg err"} role="status">
            {st.msg}
          </p>
        )}
      </form>
    </section>
  );
}

export default function App() {
  const p = { focus: [], skills: [], experience: [], education: [], ...PROFILE };
  useFx(0);

  return (
    <>
      <div className="progress" aria-hidden="true" />
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <div className="spot" aria-hidden="true" />
      <Header p={p} />
      <main>
        <Hero p={p} />
        <Marquee />
        <About p={p} />
        <Projects list={PROJECTS} github={p.github} />
        <Github profile={p} />
        <Contact p={p} />
      </main>
      <footer className="footer">
        <span>© {new Date().getFullYear()} Oğuzhan Sancar</span>
        <span>React ve Vite ile yapıldı</span>
      </footer>
    </>
  );
}