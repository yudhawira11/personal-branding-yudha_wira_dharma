import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useBrandingController } from "../controllers/useBrandingController";

export function HomeView() {
  const brandingController = useBrandingController();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [cursorHovering, setCursorHovering] = useState(false);
  const [finePointer, setFinePointer] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);
  const snakeSegmentRefs = useRef<Array<HTMLDivElement | null>>([]);
  const targetPointerRef = useRef({ x: -100, y: -100 });
  const snakePointsRef = useRef(Array.from({ length: 14 }, () => ({ x: -100, y: -100 })));

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");
    if (!media.matches) {
      return;
    }
    setFinePointer(true);

    const interactiveSelector = "a,button,input,textarea,label,.card,.chip,.filter-btn";
    let animationFrameId = 0;

    const handleMouseMove = (event: MouseEvent) => {
      targetPointerRef.current = { x: event.clientX, y: event.clientY };
    };

    const handlePointerOver = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      setCursorHovering(Boolean(target?.closest(interactiveSelector)));
    };

    const handlePointerOut = (event: PointerEvent) => {
      const relatedTarget = event.relatedTarget as HTMLElement | null;
      setCursorHovering(Boolean(relatedTarget?.closest(interactiveSelector)));
    };

    const animateSnake = () => {
      const snakePoints = snakePointsRef.current;
      const targetPointer = targetPointerRef.current;

      snakePoints[0].x += (targetPointer.x - snakePoints[0].x) * 0.34;
      snakePoints[0].y += (targetPointer.y - snakePoints[0].y) * 0.34;

      for (let index = 1; index < snakePoints.length; index += 1) {
        snakePoints[index].x += (snakePoints[index - 1].x - snakePoints[index].x) * 0.38;
        snakePoints[index].y += (snakePoints[index - 1].y - snakePoints[index].y) * 0.38;
      }

      snakeSegmentRefs.current.forEach((segment, index) => {
        const point = snakePoints[index];
        if (!segment || !point) {
          return;
        }

        segment.style.transform = `translate(${point.x}px, ${point.y}px) translate(-50%, -50%)`;
      });

      animationFrameId = window.requestAnimationFrame(animateSnake);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("pointerover", handlePointerOver);
    document.addEventListener("pointerout", handlePointerOut);
    animationFrameId = window.requestAnimationFrame(animateSnake);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("pointerover", handlePointerOver);
      document.removeEventListener("pointerout", handlePointerOut);
      window.cancelAnimationFrame(animationFrameId);
      setFinePointer(false);
    };
  }, []);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const ok = await brandingController.submitContact({
      name,
      email,
      subject,
      message,
    });

    if (ok) {
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    }
  };

  if (brandingController.loading) {
    return (
      <main className="page-shell loading-shell">
        <p>Memuat data branding...</p>
      </main>
    );
  }

  if (brandingController.error || !brandingController.data) {
    return (
      <main className="page-shell loading-shell">
        <h1>Terjadi Masalah</h1>
        <p>{brandingController.error ?? "Data belum tersedia."}</p>
        <button className="btn btn-primary" type="button" onClick={() => void brandingController.refresh()}>
          Coba Lagi
        </button>
      </main>
    );
  }

  const { profile, stats, skills, timeline, testimonials } = brandingController.data;

  return (
    <main className="page-shell">
      {finePointer && (
        <div className="snake-cursor" aria-hidden="true">
          {Array.from({ length: 14 }).map((_, index) => (
            <div
              key={`snake-segment-${index}`}
              ref={(element) => {
                snakeSegmentRefs.current[index] = element;
              }}
              className={`snake-segment ${index === 0 ? "head" : ""} ${cursorHovering ? "is-hovering" : ""}`}
              style={{ ["--i" as string]: index } as CSSProperties}
            />
          ))}
        </div>
      )}
      <header className="topbar">
        <a href="#home" className="logo">
          YW
        </a>
        <nav className="nav-links">
          <a href="#profile">Profil</a>
          <a href="#portfolio">Portofolio</a>
          <a href="#timeline">Journey</a>
          <a href="#contact">Kontak</a>
        </nav>
        <button className="btn btn-outline" type="button" onClick={brandingController.toggleTheme}>
          {brandingController.theme === "dark" ? "Light" : "Dark"} Mode
        </button>
      </header>

      <section id="home" className="hero">
        <div className="hero-grid">
          <div className="hero-main">
            <p className="eyebrow">Personal Branding</p>
            <h1>
              {profile.name}
              <span>{profile.title}</span>
            </h1>
            <p className="hero-text">{profile.summary}</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#portfolio">
                Lihat Portofolio
              </a>
              <a className="btn btn-outline" href="#contact">
                Ajak Kolaborasi
              </a>
            </div>
          </div>
          <aside className="hero-photo-wrap" aria-label="Foto profil Yudha Wira Dharma">
            {!photoFailed ? (
              <img
                className="hero-photo"
                src="/images/yudha-profile.png"
                alt="Yudha Wira Dharma"
                loading="eager"
                onError={() => setPhotoFailed(true)}
              />
            ) : (
              <div className="hero-photo-placeholder">
                <strong>YW</strong>
                <p>Simpan fotomu di `public/images/yudha-profile.png`</p>
              </div>
            )}
          </aside>
        </div>
        <div className="stats-grid">
          {stats.map((item) => (
            <article key={item.label} className="card stat-card">
              <p>{item.label}</p>
              <strong>{item.value}</strong>
            </article>
          ))}
        </div>
      </section>

      <section id="profile" className="section split-grid">
        <article className="card">
          <h2>Tentang Saya</h2>
          <p>
            Halo, saya {profile.name}. Saat ini saya aktif sebagai mahasiswa yang fokus mengembangkan skill web
            development, terutama untuk membangun produk digital yang efektif dan mudah dipakai.
          </p>
          <p>
            Basis saya berada di {profile.location} dan saya terbuka untuk peluang magang, freelance, maupun proyek
            kolaboratif.
          </p>
          <a href={`mailto:${profile.email}`} className="email-link">
            {profile.email}
          </a>
        </article>
        <article className="card">
          <h2>Skill Utama</h2>
          <div className="skill-wrap">
            {skills.map((skill) => (
              <span key={skill} className="chip">
                {skill}
              </span>
            ))}
          </div>
        </article>
      </section>

      <section id="portfolio" className="section">
        <div className="section-title">
          <h2>Portofolio Pilihan</h2>
          <div className="filter-wrap">
            {brandingController.categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => brandingController.setActiveCategory(category)}
                className={`filter-btn ${brandingController.activeCategory === category ? "active" : ""}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        <div className="project-grid">
          {brandingController.filteredProjects.map((project) => (
            <article key={project.id} className="card project-card">
              <p className="project-meta">
                {project.category} - {project.year}
              </p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tech-wrap">
                {project.tech.map((tech) => (
                  <span key={`${project.id}-${tech}`} className="chip small">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="timeline" className="section split-grid">
        <article className="card">
          <h2>Journey</h2>
          <div className="timeline-list">
            {timeline.map((item) => (
              <div key={`${item.year}-${item.title}`} className="timeline-item">
                <span>{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </article>
        <article className="card">
          <h2>Testimoni</h2>
          <div className="testimonial-list">
            {testimonials.map((item) => (
              <blockquote key={item.name}>
                <p>"{item.quote}"</p>
                <cite>{item.name}</cite>
              </blockquote>
            ))}
          </div>
        </article>
      </section>

      <section id="contact" className="section">
        <article className="card contact-card">
          <h2>Mari Bangun Sesuatu Bersama</h2>
          <p>
            Punya ide proyek, butuh partner development, atau ingin diskusi seputar React dan Laravel? Kirim pesan di
            bawah ini.
          </p>

          <form className="contact-form" onSubmit={onSubmit}>
            <label>
              Nama
              <input value={name} onChange={(event) => setName(event.target.value)} required />
            </label>
            <label>
              Email
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </label>
            <label>
              Subjek
              <input value={subject} onChange={(event) => setSubject(event.target.value)} />
            </label>
            <label>
              Pesan
              <textarea value={message} onChange={(event) => setMessage(event.target.value)} rows={5} required />
            </label>

            <button className="btn btn-primary" type="submit" disabled={brandingController.contactStatus === "sending"}>
              {brandingController.contactStatus === "sending" ? "Mengirim..." : "Kirim Pesan"}
            </button>

            {brandingController.contactFeedback && (
              <p className={`feedback ${brandingController.contactStatus}`}>
                {brandingController.contactFeedback}
              </p>
            )}
          </form>
        </article>
      </section>
    </main>
  );
}
