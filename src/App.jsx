import { useEffect, useState } from 'react'
import './App.css'

const navigation = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Projects', 'projects'],
  ['Creative Works', 'creative'],
  ['Skills', 'skills'],
  ['Contact', 'contact'],
]

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="回到首頁">T<span>.</span></a>
        <nav aria-label="主要導覽">
          {navigation.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <button className="theme-toggle" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label="切換深淺色模式">
          {theme === 'light' ? '☾' : '☀'}
        </button>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <p className="eyebrow">PORTFOLIO · 2026</p>
          <div className="hero-grid">
            <div>
              <h1>Turning ideas<br /><em>into</em> meaningful<br />progress.</h1>
              <p className="hero-copy">你好，我是 Tiffany。具備設計、行銷與技術背景，專注於需求理解、專案規劃、團隊協作與成果驗證。</p>
              <div className="hero-actions"><a className="button button-dark" href="#projects">Explore Projects <span>↗</span></a><a className="text-link" href="#about">More about me</a></div>
            </div>
            <div className="hero-aside">
              <div className="portrait-placeholder"><span>YOUR<br />PHOTO</span><small>Replace with a personal portrait</small></div>
              <p className="aside-note">SOFTWARE PROJECT MANAGEMENT<br />DESIGN · MARKETING · TECHNOLOGY</p>
            </div>
          </div>
          <div className="hero-bottom"><span>BASED IN TAIWAN</span><span>SCROLL TO EXPLORE ↓</span></div>
        </section>

        <section className="intro section-wrap" id="about">
          <p className="eyebrow">01 / ABOUT ME</p>
          <div className="split-heading"><h2>Curiosity brought<br />me <em>here.</em></h2><p>從圖文傳播與設計出發，走過行銷企劃與前端開發的學習歷程，逐步找到自己希望在軟體專案中發揮的價值。</p></div>
          <a className="text-link" href="#about-details">Discover my story ↗</a>
        </section>

        <section className="projects section-wrap" id="projects">
          <div className="section-heading"><div><p className="eyebrow">02 / SELECTED WORK</p><h2>Selected <em>projects.</em></h2></div><p>從需求釐清到執行驗證，記錄不同類型的專案實踐。</p></div>
          <div className="project-grid">
            <a className="project-card project-feature" href="#contact"><div className="project-art cat-art"><span>CAT<br />REVIEW</span></div><div className="project-meta"><div><h3>喵皇御膳房</h3><p>Team Project · Product Planning & Frontend</p></div><span>↗</span></div></a>
            <a className="project-card" href="#contact"><div className="project-art ledger-art"><span>日日帳<br /><small>EXPENSE TRACKER</small></span></div><div className="project-meta"><div><h3>日日帳</h3><p>Personal Project · Product Improvement</p></div><span>↗</span></div></a>
            <a className="project-card" href="#contact"><div className="project-art campaign-art"><span>CONTENT<br />& CAMPAIGN</span></div><div className="project-meta"><div><h3>華語學習社團行銷計畫</h3><p>Marketing Planning · Content Strategy</p></div><span>↗</span></div></a>
          </div>
        </section>

        <section className="about-details section-wrap" id="about-details">
          <p className="eyebrow">03 / HOW I WORK</p><h2>Make things clear.<br /><em>Move things forward.</em></h2>
          <div className="principles">
            {['Understand & Analyze', 'Plan & Drive', 'Align & Collaborate', 'Validate & Improve'].map((item, index) => <article key={item}><span>0{index + 1}</span><h3>{item}</h3><p>{['釐清需求與問題背景，整理資訊並找出重點。','拆解目標、安排時程，持續掌握進度。','整合不同觀點，協助團隊建立共識。','透過測試與回饋確認品質，持續改善。'][index]}</p></article>)}
          </div>
        </section>

        <section className="more-pages section-wrap">
          <div className="mini-panel" id="creative"><p className="eyebrow">04 / CREATIVE WORKS</p><h2>Design is another<br /><em>way to think.</em></h2><p>精選平面設計、社群視覺與其他創作。</p></div>
          <div className="mini-panel" id="skills"><p className="eyebrow">05 / SKILLS</p><h2>Skills &<br /><em>toolbox.</em></h2><p>專案管理、需求分析、協作溝通、設計與技術工具。</p></div>
        </section>

        <section className="contact section-wrap" id="contact"><p className="eyebrow">06 / CONTACT</p><h2>Have a project<br />in <em>mind?</em></h2><p>歡迎與我聯繫，交流專案與合作機會。</p><a className="button button-light" href="mailto:hello@example.com">Get in touch ↗</a></section>
      </main>
      <footer><span>© 2026 TIFFANY</span><span>BUILT WITH CURIOSITY & CARE</span><a href="#home">BACK TO TOP ↑</a></footer>
    </div>
  )
}

export default App
