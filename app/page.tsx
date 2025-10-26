import Header from './(components)/Header';

export default function Page(){
  return (
    <>
      <Header/>
      <main>
        <section className="hero">
          <div className="container">
            <div className="kicker">Driven by Values • Powered by Expertise</div>
            <h1 className="lead">A licensing & consulting platform connecting <span style={{color:'var(--sky)'}}>digital innovation</span> with <span style={{color:'var(--ink)'}}>real‑world execution</span>.</h1>
            <p>Seailles owns and licenses original mobile app concepts and smart features, and provides senior project management consulting across energy, oil & gas and the energy transition—especially in Asia-Pacific.</p>
            <div className="cta">
              <a className="btn" href="#contact">Start a conversation</a>
              <a className="btn secondary" href="#apps">Explore the apps</a>
            </div>
          </div>
        </section>

        <section id="services">
          <div className="container">
            <h2>What we do</h2>
            <div className="grid">
              <article className="card">
                <span className="pill">App IP • Licensing</span>
                <h3>License original mobile app concepts & smart features</h3>
                <p className="muted">Seailles develops and owns app IP and distinctive UX features. We license full deployable solutions or specific features to operating companies and partners worldwide, while retaining core code and IP ownership.</p>
              </article>
              <article className="card">
                <span className="pill">Consulting • APAC Focus</span>
                <h3>Project management & execution advisory</h3>
                <p className="muted">Senior consulting for O&G/LNG/FPSO and energy transition projects: constructability reviews, contract & claims support, schedule/risk governance and delivery oversight for Asian operators, EPCs and investors.</p>
              </article>
            </div>
          </div>
        </section>

        <section id="about">
          <div className="container">
            <h2>About Seailles</h2>
            <div className="grid">
              <article className="card">
                <h3>Our model</h3>
                <p className="muted">Seailles is an IP‑holding and services platform registered in Hong Kong. We retain ownership of app concepts, code and patents, and license them to independent operating entities so each product can onboard investors and partners separately.</p>
              </article>
              <article className="card">
                <h3>APAC focus</h3>
                <p className="muted">Headquartered in Hong Kong with strong ties to Singapore and the wider Asia‑Pacific region. We collaborate with operators, EPCs and technology partners across APAC.</p>
              </article>
              <article className="card">
                <h3>Founder</h3>
                <p className="muted">Founded by Xavier Faguer, a senior project/construction manager with 18+ years leading large energy projects (FPSO, LNG) and a parallel track in digital product design and UX.</p>
              </article>
              <article className="card">
                <h3>Values</h3>
                <p className="muted">Integrity, precision and long‑term partnerships. We keep governance lean and documentation clear to help teams execute faster.</p>
              </article>
            </div>
          </div>
        </section>

        <section id="apps" className="apps">
          <div className="container">
            <h2>App portfolio</h2>
            <div className="grid">
              <a className="tile" href="https://hivemeup.com/" target="_blank" rel="noopener">
                <div className="thumb" aria-hidden="true"></div>
                <div className="body">
                  <h3>HiveMeUp</h3>
                  <p className="muted">Location‑aware event discovery with community & safety features.</p>
                </div>
              </a>
              <a className="tile" href="https://dogstalker.com/" target="_blank" rel="noopener">
                <div className="thumb" aria-hidden="true"></div>
                <div className="body">
                  <h3>Dog Stalker</h3>
                  <p className="muted">A playful community for dog lovers: events, meetups, contests.</p>
                </div>
              </a>
              <a className="tile" href="https://streetartworldmuseum.com/" target="_blank" rel="noopener">
                <div className="thumb" aria-hidden="true"></div>
                <div className="body">
                  <h3>Street Art World Museum</h3>
                  <p className="muted">A global map and social curation of street art in every city.</p>
                </div>
              </a>
              <a className="tile" href="https://taskmatex.com/" target="_blank" rel="noopener">
                <div className="thumb" aria-hidden="true"></div>
                <div className="body">
                  <h3>TaskMateX</h3>
                  <p className="muted">Fair, gamified household task management for modern families.</p>
                </div>
              </a>
            </div>
          </div>
        </section>

        <section id="contact">
          <div className="container">
            <h2>Contact</h2>
            <div className="grid">
              <form className="card" style={{gridColumn:'span 12', display:'grid', gap:12}} method="POST" action="https://formspree.io/f/your-form-id">
                <label> Name <br/><input type="text" name="name" required style={{width:'100%',padding:'12px',borderRadius:10,border:'1px solid #d0dbe6',background:'transparent',color:'inherit'}}/></label>
                <label> Email <br/><input type="email" name="email" required style={{width:'100%',padding:'12px',borderRadius:10,border:'1px solid #d0dbe6',background:'transparent',color:'inherit'}}/></label>
                <label> Message <br/><textarea name="message" rows={6} required style={{width:'100%',padding:'12px',borderRadius:10,border:'1px solid #d0dbe6',background:'transparent',color:'inherit'}}/></label>
                <div style={{display:'flex',gap:12,alignItems:'center'}}>
                  <button className="btn" type="submit">Send</button>
                  <small className="muted">We usually reply within 2–3 business days.</small>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container row" style={{justifyContent:'space-between'}}>
          <small>© {new Date().getFullYear()} Seailles Limited. All rights reserved.</small>
          <small className="muted">Driven by Values. Powered by Expertise.</small>
        </div>
      </footer>
    </>
  );
}
