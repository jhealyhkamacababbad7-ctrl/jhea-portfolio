import Image from "next/image";

const nav = ["Home", "About", "Work", "Skills", "Reviews", "Contact"];

const projects = [
  { num: "01", title: "Personal Portfolio", type: "Portfolio Website" },
  {
    num: "02",
    title: "E-commerce Store",
    type: "Online Store",
    image: "/ecommerce.jpg",
    link: "https://www.figma.com/proto/wfHw9kF8yXhOrgOYK2IPt7?node-id=0-1&t=pWiyfuJlAkT1WCtg-6",
  },

  {
  num: "03",
  title: "Food Store",
  type: "Online Food Store",
  image: "/hauz.jpg",
  link: "https://burgerhauz.vercel.app/",
},
];

const skills = [
  { name: "HTML & CSS", level: 85 },
  { name: "JavaScript", level: 80 },
  { name: "React / Next.js", level: 75 },
  { name: "UI/UX Design", level: 80 },
];

const tools = ["next.js", "VS Code", "Git",];

export default function Home() {
  return (
    <>
      {/* Header */}
      <header className="header">
        <nav className="menu">
          {nav.map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`}>{n}</a>
          ))}
        </nav>
        <a href="#contact" className="pill">Let’s connect</a>
      </header>

      {/* Slide dots */}
      <nav className="dots" aria-label="Slides">
        {nav.map((n) => (
          <a key={n} href={`#${n.toLowerCase()}`} aria-label={n} />
        ))}
      </nav>

      <main>
        {/* 1. HOME */}
        <section id="home" className="slide hero-slide">
  <div className="hero-center">
    <img src="/profile.jpg" alt="Jhea Iyhka Macababbad" className="hero-avatar" />
    <h1>Jhea Iyhka Macababbad</h1>
    <p className="hero-role">Aspiring Web Developer </p>
  </div>

  <a href="#about" className="hero-scroll">
    <span className=""></span>
   
  </a>
</section>
        {/* 2. ABOUT */}
        <section id="about" className="slide about">
          <div className="photo">
            <Image src="/jai.jpg" alt="Jhea" width={500} height={500} />
          </div>
          <div>
            <div>

  <h2>
    Hi, I'm Jhea lyhka Macababbad!
  </h2>
  <p className="lead">
   I am an aspiring web developer with an interest in technology, web design,
        and creating functional and user-friendly websites. I have basic knowledge
        of programming and web development, including HTML, CSS, Java, and
        JavaScript. I am eager to improve my technical skills, learn new tools, and
        explore creative ways to solve problems through technology. My goal is to become
        a skilled web developer and contribute to the development of innovative and 
        useful digital solutions.
  </p>

        <div className="cta-row">
          <a href="#work" className="btn-primary">More about me!</a>
          <a href="#skills" className="link"></a>
        </div>
      </div>
          </div>
        </section>


        {/* 4. WORK */}
        <section id="work" className="slide">
          <div className="head">
            <p className="eyebrow">SELECTED WORK </p>
            <h2>Projects I’m <em>proud of</em></h2>
          </div>
          <div className="cards work">
            {projects.map((p) => {
  const card = (
    <div key={p.title} className="card">
      <div
  className="mock"
  style={p.image ? { background: `url(${p.image}) center/cover no-repeat` } : undefined}
>
  <span className="num">{p.num}</span>
</div>
      <h3>{p.title}</h3>
      <p>{p.type}</p>
    </div>
  );

  return p.link ? (
    <a
      key={p.title}
      href={p.link}
      target="_blank"
      rel="noopener noreferrer"
      className="card-link"
    >
      {card}
    </a>
  ) : (
    card
  );
})}
          </div>
        </section>

        {/* 5. SKILLS */}
        <section id="skills" className="slide two">
          <div>
            <p className="eyebrow">MY SKILLS </p>
            <h2>
              Tools and skills I <em>use</em>
            </h2>
            <p className="lead">
              I’m always learning and improving, one project at a time.
            </p>
            <div className="tags">
              {tools.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
          <div>
            {skills.map((s) => (
              <div key={s.name} className="bar">
                <div className="bar-top">
                  <span>{s.name}</span>
                  <span>{s.level}%</span>
                </div>
                <div className="track">
                  <div className="fill" style={{ width: `${s.level}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. REVIEWS */}
        <section id="reviews" className="slide">
          <div className="head">
            <p className="eyebrow">KIND WORDS </p>
            <h2>What people <em>say</em></h2>
          </div>
          <div className="quote">
            <div className="mark">“</div>
            <p>
              Jhea is creative, dedicated and amazing to work with. She
              delivers ideas that are not just beautiful, but truly impactful.
            </p>
          </div>
        </section>

        {/* 7. CONTACT */}
        <section id="contact" className="slide contact two">
          <div>
            <h2>
              Let’s create something
              <br />
              <span className="script">beautiful together.</span>
            </h2>
            <p className="lead">
              I’m currently available for freelance projects and collaborations.
            </p>
            <a href="mailto:hello@jhea.net" className="btn">Let’s connect →</a>
          </div>
          <ul>
            <li>📧 jhea@gmail.com</li>
            <li>📍 Davao City, Philippines</li>
            <li>📞 09560756241</li>
          </ul>
        </section>
      </main>

      <footer className="footer">

      </footer>
    </>
  );
}
