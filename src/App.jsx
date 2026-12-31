import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { BrowserRouter, NavLink, Route, Routes, Link, useLocation, useNavigationType } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import { creativeCategories, creativeGroups } from './creativeWorksData'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import './App.css'

const asset = (path) => {
  const cleanPath = path.replace(/^\/+/, '')
  const optimizedPath = /\.(png|jpe?g)$/i.test(cleanPath)
    ? `optimized/${cleanPath.replace(/\.(png|jpe?g)$/i, '.webp')}`
    : cleanPath
  return `${import.meta.env.BASE_URL}${optimizedPath}`
}

const navigation = [
  ['Home', '/'], ['About Me', '/about'], ['Projects', '/projects'],
  ['Creative Works', '/creative-works'], ['Skills', '/skills'], ['Contact', '/contact'],
]

function Header({ theme, onToggle }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return <header className="site-header">
    <Link className="wordmark" to="/" aria-label="回到首頁" onClick={() => setMenuOpen(false)}>T<span>.</span></Link>
    <nav className={menuOpen ? 'site-nav is-open' : 'site-nav'} aria-label="主要導覽">{navigation.map(([label, path]) => <NavLink end={path === '/'} key={path} to={path} onClick={() => setMenuOpen(false)}>{label}</NavLink>)}</nav>
    <div className="header-actions">
      <button className="menu-toggle" type="button" onClick={() => setMenuOpen(open => !open)} aria-label={menuOpen ? '關閉導覽選單' : '開啟導覽選單'} aria-expanded={menuOpen}>
        <span></span><span></span><span></span>
      </button>
      <button className="theme-toggle" type="button" onClick={onToggle} aria-label="切換深淺色模式">{theme === 'light' ? '☾' : '☀'}</button>
    </div>
  </header>
}

function Footer() {
  return <footer className="site-footer"><div className="footer-meta"><span>© 2026 TIFFANY</span><span>BUILT WITH CURIOSITY & CARE</span></div><nav className="footer-navigation" aria-label="頁尾導覽索引"><span className="footer-nav-title">EXPLORE</span>{navigation.map(([label, path]) => <NavLink end={path === '/'} key={path} to={path}>{label}</NavLink>)}</nav></footer>
}

function BackToTopButton() {
  return <button className="back-to-top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="回到頁面頂端" title="回到頂端">↑</button>
}

function PageIntro({ eyebrow, title, subtitle }) {
  return <div className="page-intro section-wrap"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{subtitle && <p className="page-subtitle">{subtitle}</p>}</div>
}

function Home() {
  return <>
    <section className="hero section-wrap">
      <p className="eyebrow">PORTFOLIO · 2026</p>
      <div className="hero-grid"><div>
        <h1>Turning ideas<br /><em>into</em> meaningful<br />progress.</h1>
        <div className="hero-identity"><span className="hero-name-zh">戴凡翊</span><span className="hero-name-en">TIFFANY TAI</span><span className="hero-role">PROJECT MANAGER · 專案管理</span></div>
        <p className="hero-copy">你好，我是 Tiffany。具備設計、行銷與前端開發背景，累積需求整理、專案規劃與團隊協作經驗，期望結合跨領域能力，投入專案管理。</p>
        <div className="hero-actions"><Link className="button button-dark" to="/projects">Explore Projects <span>↗</span></Link><Link className="text-link" to="/about">More about me</Link></div>
      </div><div className="hero-aside"><div className="identity-art"><img src={asset('/已貼上 2026-12-29 6.33.01 下午.png')} alt="以不規則多邊形呈現設計、行銷、技術與專案管理等多元經歷的連結" fetchPriority="high" decoding="async" /></div><p className="aside-note">DESIGN · MARKETING · TECHNOLOGY<br />PROJECT MANAGEMENT</p></div></div>
      <div className="hero-bottom"><span>BASED IN TAIWAN</span><span>SCROLL TO EXPLORE ↓</span></div>
    </section>
    <section className="intro section-wrap"><p className="eyebrow">01 / ABOUT ME</p><div className="split-heading"><h2>Curiosity brought<br />me <em>here.</em></h2><p>具備設計、行銷與前端開發的跨領域背景，對專案規劃、問題分析與團隊協作充滿熱忱。擅長釐清需求、整理資訊與拆解問題，並透過任務規劃、時程管理及跨團隊溝通，協助專案持續推進。面對不熟悉的領域，習慣主動研究、整合資訊並尋找解決方式，期望結合跨領域經驗，持續在專案管理領域累積實務能力。</p></div><Link className="text-link" to="/about">Discover my story ↗</Link></section>
    <section className="projects section-wrap"><div className="section-heading"><div><p className="eyebrow">02 / SELECTED WORK</p><h2>Selected <em>projects.</em></h2></div><p>從需求釐清到執行驗證，記錄不同類型的專案實踐。</p></div><div className="project-grid">
      <ProjectCard to="/projects/cat-review" art="cat-art" title="喵皇御膳房" desc="Team Project · Project Planning & Coordination" artText={<>CAT<br />REVIEW</>} />
      <ProjectCard to="/projects/chinese-marketing" art="campaign-art" title="華語學習社團行銷計畫" desc="Marketing Planning · Cross-border Team Coordination" artText={<>CONTENT<br />& CAMPAIGN</>} />
    </div><div className="home-more"><Link className="text-link" to="/projects">View all projects ↗</Link></div></section>
    <section className="about-details section-wrap"><p className="eyebrow">03 / CORE COMPETENCIES</p><h2>What I bring<br /><em>to a project.</em></h2><CoreCompetencies /></section>
    <section className="more-pages section-wrap" aria-label="更多內容"><div className="more-pages-intro"><p className="eyebrow">MORE TO EXPLORE</p><h2>A little more<br /><em>about me.</em></h2><p>除了專案經驗，也整理了設計作品與專業能力，從不同面向認識我的背景與工作方式。</p></div><div className="more-pages-links"><Link className="home-link-card" to="/creative-works"><span>01 / CATEGORY</span><h3>Creative <em>works.</em></h3><p>精選平面設計、社群視覺與個人創作。</p><b>Explore works ↗</b></Link><Link className="home-link-card" to="/skills"><span>02 / CATEGORY</span><h3>Skills & <em>toolbox.</em></h3><p>專案管理、需求分析、協作方法與技術工具。</p><b>Explore works ↗</b></Link></div></section>
    <ContactStrip />
  </>
}

function ProjectCard({ to, art, title, desc, artText, image, featured }) {
  return <Link className={`project-card ${featured ? 'project-feature' : ''}`} to={to}><div className={`project-art ${art}`}>{image ? <img src={image} alt={`${title}專案封面`} loading="lazy" decoding="async" /> : <span>{artText}</span>}</div><div className="project-meta"><div><h3>{title}</h3><p>{desc}</p></div><span>↗</span></div></Link>
}

function Principles() {
  const items = [
    ['Understand & Analyze', '釐清需求與問題背景，整理資訊並找出需要處理的重點。'],
    ['Plan & Drive', '將目標拆解成具體任務，安排執行順序與時程，持續掌握進度。'],
    ['Align & Collaborate', '整合不同成員的想法，透過討論建立共識並推動合作。'],
    ['Validate & Improve', '透過測試、回饋與檢討確認品質，持續調整改善。'],
  ]
  return <div className="principles">{items.map(([title, desc], i) => <article key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{desc}</p></article>)}</div>
}

function CoreCompetencies() {
  const items = [
    ['Project Management', '專案管理', '將目標轉化為具體執行計畫，安排工作優先順序與時程，持續追蹤進度並協調團隊推進專案。', ['專案規劃', '任務拆解', '時程管理', '進度追蹤']],
    ['Analysis & Problem Solving', '分析與問題解決', '釐清需求與問題背景，整理複雜資訊、分析問題，並尋找可行的解決方式。', ['需求釐清', '資訊整理', '邏輯分析', '問題排除']],
    ['Communication & Collaboration', '溝通與協作', '整合不同角色的想法與需求，透過溝通協調建立共識，讓團隊朝共同目標合作。', ['跨團隊溝通', '意見整合', '團隊協調', '共識建立']],
    ['Quality Assurance', '品質管理與驗證', '透過功能測試、問題檢查與成果驗收，確認執行結果符合預期並持續改善。', ['功能測試', '問題排查', '成果驗收', '品質確認']],
  ]
  return <div className="competencies">{items.map(([english, title, desc, tags], i) => <article key={english}><span className="competency-number">0{i + 1} / {english}</span><h3>{title}</h3><p>{desc}</p><div className="tag-list">{tags.map(tag => <span key={tag}>{tag}</span>)}</div></article>)}</div>
}

function About() {
  const jobs = [

    ['南山人壽', '業務代表', '2020.10 – 2022.03', '主動學習金融與保險商品知識，依據客戶的生活情境與保障需求整理資訊，將較複雜的內容轉化為容易理解的說明。這段經歷讓我持續練習需求傾聽、主動聯繫與溝通表達，也逐步建立與不同對象互動及維繫關係的能力。', '保險知識', '需求傾聽', '客戶溝通', '資訊轉譯'],
    ['樂眾科技', '平面設計／美編', '2022.05 – 2023.07', '負責平面視覺與美編工作，依照需求製作及整理圖文素材，留意版面配置、資訊層級與整體視覺一致性。任職期間主動接觸前端開發，在工程師指導下學習 Git 版本控制與基本開發規範，並參與 UI/UX 討論，逐步理解設計、需求與實際開發之間的協作關係。', '平面設計', '視覺溝通', 'Git 版本控制', '跨職能協作'],
    ['齡活有限公司附設新北市私立齡活居家長照機構', '平面設計／美編、社群社團督導', '2024.02 – 2024.07', '參與勞動部移工數位學習計畫，負責華語學習社團相關視覺素材與宣傳內容，並協調四國編輯團隊。工作內容包含整理合作方式與內容執行規範、安排培訓、追蹤內容進度，以及協助對接影音團隊，讓不同語言與職能的成員能依照共同方向協作。', '移工數位學習', '社群行銷', '跨國團隊協調', '流程與培訓'],
    ['十三洋行有限公司', '行銷企劃', '2024.09 – 2025.04', '負責多項行銷專案的企劃與執行，包含行銷文案、圖片需求規劃及影音腳本撰寫，並擔任客戶與內部團隊的溝通窗口。工作中負責確認客戶需求、整合執行資訊、安排專案時程及追蹤進度；每月定期召開客戶成效檢討會議，彙整執行成果與數據、分析成效並提出優化建議，再與客戶討論及確認下個月的行銷策略與執行規劃。', '客戶溝通', '專案時程管理', '成效分析', '策略規劃'],
    ['喬昱科技', '資安專案經理', '2026.09 – 2026.11', '參與資安產品與服務研究，整理 Bitsight、Cyble 的產品功能及 EASM（SPM）、CM 等服務模組，協助釐清產品定位與需求對應。工作內容包含 POC 測試規劃與測試項目整理、標案資料準備，以及產品資訊與專案文件彙整，支援內部評估及客戶需求溝通。', '資安產品研究', '需求與服務整理', 'POC 規劃', '標案文件'],

  ]
  return <><PageIntro eyebrow="ABOUT ME · MY STORY" title={<>從跨領域探索，<br /><em className="accent-text">找到想發揮的價值。</em></>} subtitle="一路從設計、行銷走向技術與專案管理，持續理解自己適合的工作方式。" />
    <section className="content-section section-wrap story-section"><p className="eyebrow">01 / MY STORY</p><div className="story-copy"><p>我的職涯從<span className="story-highlight">圖文傳播與設計背景</span>開始，之後陸續接觸保險業務、平面設計、行銷企劃、前端開發及科技產品相關工作。不同領域的經驗，讓我逐漸累積多元的專業能力，也幫助我更清楚認識自己的特質，以及希望在工作中發揮的價值。</p><p>第一份正式工作，我選擇投入保險業務。除了希望了解金融與保險相關知識，也希望透過需要主動與人接觸的工作挑戰自己。過去的我比較內向，不擅長主動開啟話題，因此<span className="story-highlight">刻意讓自己走出熟悉的環境</span>，練習聯繫客戶、參與陌生聚會並與不同的人交流。這段經歷讓我明白，個性不一定需要改變；透過練習與行動，仍然能逐步跨越原本認為困難的事情。</p><p>後來回到熟悉的設計領域，我開始從單純製作視覺素材，逐漸參與<span className="story-highlight">行銷企劃與專案執行</span>。除了設計與內容製作，也接觸<span className="story-highlight">需求確認、資訊整理、工作分配、時程安排及跨角色溝通</span>。我發現自己感興趣的不只是完成單一任務，更在於<span className="story-highlight">理解需求、整理問題、規劃執行方式，以及整合不同成員的專長</span>，讓工作能朝共同目標推進。</p><p>對程式邏輯與技術的興趣，讓我開始投入<span className="story-highlight">前端開發</span>學習，並透過團隊專案實際參與軟體開發流程。這段經驗讓我理解前端實作、API 串接及團隊協作時可能遇到的限制，也讓我從技術角度觀察需求、分工、進度與品質之間的關係。實際參與開發後，我更加確定自己關注的不只是功能如何完成，也包括專案方向是否清楚、工作流程是否合理，以及團隊遇到阻礙時如何找出可行的解決方式。</p><p>後續接觸科技與資安產品相關工作，讓我進一步認識企業軟體產品、服務模組、POC 測試規劃及標案文件準備等工作內容，也更確認自己希望在軟體領域發展<span className="story-highlight">專案管理職涯</span>。我希望結合設計、行銷與技術背景，投入軟體專案管理，從<span className="story-highlight">需求理解、資訊整合、工作規劃、團隊協作到成果驗證</span>，協助不同角色釐清目標、有效合作，讓專案在兼顧執行效率與品質的前提下持續推進。</p><p>對我而言，跨領域的累積不是單純轉換跑道，而是透過不同經驗理解問題、拓展視角，逐步找到最能發揮自身能力的位置。</p></div></section>
    <section className="content-section timeline-section"><div className="section-wrap"><p className="eyebrow">02 / CAREER JOURNEY</p><h2>Career <em>journey.</em></h2><div className="timeline">{jobs.map(([company, role, date, desc, ...tags]) => <article className="timeline-item" key={company}><div className="timeline-date">{date}</div><div><h3>{company}</h3><p className="job-role">{role}</p><p>{desc}</p><div className="tag-list">{tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></article>)}</div></div></section>
    <section className="content-section section-wrap education-section"><p className="eyebrow">03 / EDUCATION</p><h2>Education<span className="accent-text">.</span></h2><div className="education-list"><article className="education-entry"><div className="education-period">2017.09 – 2021.06</div><div><h3>國立臺灣師範大學</h3><p>圖文傳播學系｜大學畢業</p></div></article><article className="education-entry"><div className="education-period">2014.09 – 2017.06</div><div><h3>臺北市立大安高級職業工業學校</h3><p>圖文傳播科｜高職畢業</p></div></article><article className="education-entry"><div className="education-period">2011.09 – 2014.06</div><div><h3>臺北市立弘道國民中學</h3><p>國中畢業</p></div></article></div></section>
    <section className="content-section section-wrap timeline-section"><p className="eyebrow">04 / WORKING PHILOSOPHY</p><h2>讓事情有條理地推進，<br /><em className="accent-text">讓團隊發揮所長。</em></h2><p className="section-lead">我習慣先釐清目標與需求，再將資訊整理成具體的執行方向。過程中重視任務拆解、角色分工與進度追蹤，也會透過持續溝通及成果確認，及早發現問題、調整做法，讓團隊能在共同理解的基礎上穩定推進。</p><Principles /></section>
    <section className="content-section section-wrap"><p className="eyebrow">05 / LEADERSHIP & ACTIVITIES</p><h2>Leadership & <em>activities.</em></h2><div className="info-grid"><article><h3>高中吉他社｜教學</h3><p>每週兩次教學弟妹，自製教學本，並參與社務討論、團練與表演活動。</p></article><article><h3>大學吉他社｜家長股股員、美宣股長</h3><p>擔任家長股時照顧學弟妹、整理分享資料；擔任美宣股長時負責社群視覺、主視覺、海報、Logo、社服與簡報等設計，參與社團整體視覺規劃。</p></article><article><h3>國際青年服務隊｜活動股、美宣股、美宣股長</h3><p>隸屬學校國際事務處，協助境外學生交流活動；規劃活動流程、安排任務、製作設計品、分派設計工作、協調其他股長，並開設設計與軟體課程。</p></article></div></section>
    <section className="content-section timeline-section"><div className="section-wrap"><p className="eyebrow">06 / BEYOND WORK</p><h2>Beyond <em>work.</em></h2><div className="info-grid"><article><h3>Music｜音樂</h3><p>喜歡唱歌與音樂帶來的情緒表達，也持續練習吉他；音樂能讓我轉換情緒，並在專注聆聽時暫時放下焦慮。</p></article><article><h3>Gaming｜電玩</h3><p>喜歡和朋友一起玩合作遊戲，享受共同完成挑戰的過程與成就感。線上遊戲也讓我能自在地與不同的人交流。</p></article><article><h3>Anime｜動漫</h3><p>喜歡透過動漫接觸不同的故事、角色與世界觀。好的作品不只帶來娛樂，也常能呈現不同的人生觀點，引發思考，讓我重新理解自己與他人，甚至從中獲得改變的契機。</p></article><article><h3>Puzzles & Escape Rooms｜拼圖與密室逃脫</h3><p>喜歡拼圖與解謎，享受觀察線索、整理資訊，逐步找出答案的過程。</p></article><article><h3>Psychology｜心理學</h3><p>對心理學相關主題感興趣，會透過書籍與影片了解心理、情緒與人際互動。</p></article><article><h3>Animals & Volunteering｜動物與志工</h3><p>固定參與動物志工約一年：在貓咪中途之家協助清潔、餵食、照顧與社群內容；也參與狗狗送養活動，協助現場佈置、照顧、接待與送養，並曾參與四次流浪貓救援。</p></article></div></div></section>
    <section className="content-section section-wrap"><p className="eyebrow">07 / THINGS I WANT TO EXPLORE</p><h2>Still curious, <em>still exploring.</em></h2><div className="info-grid"><article><h3>Entrepreneurship</h3><p>對創業保持興趣，持續觀察不同的可能性，也希望在累積經驗的過程中，逐步釐清適合自己的方向。</p></article><article><h3>Content Creation</h3><p>希望創作並經營自己的圖文帳號，透過文字與視覺分享想法。</p></article><article><h3>Music Performance</h3><p>期待未來能組樂團、街頭表演或嘗試駐唱。</p></article></div></section></>
}

function Projects() {
  const projectNavigation = [
    ['cat', '喵皇御膳房'],
    ['ledger', '日日帳'],
    ['campaign', '華語學習社團行銷'],
    ['marketing-execution', '行銷企劃與管理'],
    ['italy-travel', '義大利旅遊規劃'],
  ]
  return <><PageIntro eyebrow="SELECTED WORK · PROJECTS" title={<>Projects &<br /><em>experiments.</em></>} subtitle="從軟體產品、個人產品迭代到行銷企劃與自主規劃，呈現不同情境下的問題分析與執行經驗。" />
    <nav className="projects-anchor-nav section-wrap" aria-label="專案快速導覽"><span>JUMP TO</span>{projectNavigation.map(([id, label], index) => <a key={id} href={`#${id}`}><small>0{index + 1}</small>{label}<span aria-hidden="true">↓</span></a>)}</nav>
    <section className="content-section section-wrap project-detail" id="cat"><p className="eyebrow">01 / TEAM PROJECT · 2025.12 — 2026.03</p><h2>喵皇<span className="accent-text">御膳房</span></h2><p className="section-lead">寵物食品探索與知識分享平台｜4 人團隊｜Team Leader / Frontend Developer</p><div className="detail-columns"><div><h3>專案概述</h3><p>以寵物食品資訊探索為核心，整合食品分類、食品詳細資訊、知識文章與會員功能，並規劃使用者投稿機制擴充平台資料庫。</p><h3>我的角色與工作</h3><ul><li>發想專案主題並進行競品研究，整理 User Stories、Flowchart 與會議紀錄。</li><li>拆解任務、安排時程、追蹤進度，協調四人團隊並與教練溝通。</li><li>提出 Mock Data 平行開發方式與資料規格，降低 API 尚未完成造成的等待。</li><li>負責首頁、Header、Footer、RWD、Routing 與會員中心部分功能。</li><li>執行 PR Review 與功能測試，協助團隊確認交付品質。</li></ul></div><div className="detail-aside"><h3>Development</h3><p>React · Vite · Bootstrap 5 · SCSS · Axios · React Hook Form · React Router · json-server</p><h3>Project Management</h3><p>Notion · GitHub · Figma · Discord</p><a className="text-link" href="https://catreview-frontend.onrender.com/" target="_blank" rel="noreferrer">Visit project ↗</a></div></div><Link className="button button-dark case-detail-link" to="/projects/cat-review">閱讀完整專案案例與管理過程 ↗</Link></section>
    <section className="content-section timeline-section" id="ledger"><div className="section-wrap"><p className="eyebrow">02 / PERSONAL PROJECT</p><div className="case-status-label">PRIVATE PROJECT · CASE STUDY ONLY</div><h2>日日帳 <em>Expense Tracker.</em></h2><p className="section-lead">個人記帳管理系統｜以實際使用情境持續發現問題、釐清需求並與 AI 協作迭代。本案例僅呈現去識別化的需求與處理過程，不提供實際操作網站。</p><div className="info-grid"><article><h3>需求釐清</h3><p>從日常記帳流程出發，逐步整理付款方式、信用卡帳單、儲值卡與多對象支出等需求。</p></article><article><h3>問題分析</h3><p>實際操作發現表單儲存失敗時，錯誤訊息顯示在 Modal 背後，且已輸入資料消失。</p></article><article><h3>測試驗證</h3><p>蒐集 Console、Elements 與畫面資訊，明確描述預期行為，協作修正後再依情境測試。</p></article></div><Link className="button button-dark case-detail-link" to="/projects/expense-tracker">閱讀日日帳完整案例與迭代過程 ↗</Link></div></section>
    <section className="content-section section-wrap" id="campaign"><p className="eyebrow">03 / MARKETING PLANNING</p><h2>華語學習社團<span className="accent-text">行銷計畫</span></h2><p className="section-lead">勞動部移工數位學習計畫｜四國編輯團隊協調、社群內容規劃與培訓流程建立。</p><Link className="button button-dark case-detail-link" to="/projects/chinese-marketing">閱讀完整專案案例與執行過程 ↗</Link></section>
    <section className="content-section section-wrap timeline-section" id="marketing-execution"><p className="eyebrow">04 / MARKETING PLANNING & EXECUTION</p><h2>行銷企劃與<span className="accent-text">管理執行</span></h2><p className="section-lead">負責客戶需求整合、行銷內容與發布排程規劃，協調內部團隊執行，並追蹤專案進度與每月行銷成效。</p><Link className="button button-dark case-detail-link" to="/projects/marketing-execution">閱讀完整專案案例與執行內容 ↗</Link></section>
    <section className="content-section section-wrap" id="italy-travel"><p className="eyebrow">05 / PERSONAL PROJECT</p><h2>Italy Travel <em>Planning.</em></h2><p className="section-lead">獨立規劃義大利跨城市旅程，使用去趣管理每日行程與時間軸，並以 Notion 整合交通、住宿、門票、預算、eSIM、購物及出發準備等資訊；旅途中持續記錄實際狀況與行程調整。</p><Link className="button button-dark case-detail-link" to="/projects/italy-travel">閱讀完整旅遊規劃案例 ↗</Link></section></>
}

function ItalyTravelCaseStudy() {
  const itineraryUrl = 'https://www.chictrip.com.tw/?action=preView&preViewTravelId=081f1c36-99ed-478a-922d-138c84f4389d&_branch_match_id=1656219405173491955&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXT87ITC4pyizQLc5ILErVSywo0MvJzMvWr8zyt8wxiYwKj0qyrytKTUstKsrMS49PKsovL04tsnXOKMrPTQUAl0hb5kUAAAA%3D'
  const notionUrl = 'https://app.notion.com/p/2026-54ab4a0ac65082ef8fdd819a7421672a'
  const sections = [['italy-overview','專案概覽'],['italy-schedule','行程與時程管理'],['italy-information','資訊與資源管理'],['italy-budget','預算與出發準備'],['italy-adjustment','執行問題與調整'],['italy-outcome','成果與反思']]
  return <>
    <div className="case-breadcrumb section-wrap"><Link to="/projects">Projects</Link><span>/</span><span>Italy Travel Planning</span></div>
    <section className="case-hero section-wrap"><div className="case-hero-copy"><p className="eyebrow">PERSONAL PROJECT · TRAVEL PLANNING</p><h1>Italy Travel<br/><span>Planning.</span></h1><h2>跨城市行程規劃與資訊整合</h2><p className="case-summary">獨立規劃義大利多日旅程，將每日行程、跨城市交通、景點票券、住宿、預算與旅遊資源整合成可執行的計畫。使用去趣建立時間軸，並以 Notion 建立分類資料庫，作為行前準備與旅途中查閱、調整的依據。</p><div className="case-facts"><div><span>專案類型</span><strong>個人規劃專案</strong></div><div><span>旅程期間</span><strong>2026.04</strong></div><div><span>規劃範圍</span><strong>羅馬、佛羅倫斯、比薩及梵蒂岡</strong></div><div><span>使用工具</span><strong>去趣 ChicTrip · Notion</strong></div></div><div className="tag-list case-tech"><span>行程規劃</span><span>時程管理</span><span>資訊整合</span><span>資源比較</span><span>預算紀錄</span><span>問題應變</span></div><div className="case-actions"><a className="button button-dark" href={itineraryUrl} target="_blank" rel="noreferrer">查看去趣行程 ↗</a><a className="text-link" href={notionUrl} target="_blank" rel="noreferrer">查看 Notion 規劃資料 ↗</a></div></div><aside className="case-hero-panel"><span className="case-panel-kicker">ITALY · TRAVEL PLAN</span><div className="case-panel-mark">PLAN<br/><em>ORGANIZE</em><br/>ADAPT</div><p>DESTINATIONS · RESOURCES<br/>SCHEDULE · EXECUTION</p><div className="case-panel-bottom"><span>PERSONAL PROJECT</span><span>2026</span></div></aside></section>
    <section className="case-role-summary section-wrap"><div className="case-role-heading"><p className="eyebrow">MY ROLE · END-TO-END PLANNING</p><h2>整合行程、資訊與資源，<br/><em>讓計畫能實際執行。</em></h2></div><div className="case-role-grid"><article><span>01</span><h3>行程與時程</h3><p>安排每日景點順序、停留時間、交通移動與預約時段。</p></article><article><span>02</span><h3>資訊整合</h3><p>建立 Notion 分類資料，集中管理交通、住宿、票券與旅遊資訊。</p></article><article><span>03</span><h3>資源與預算</h3><p>比較住宿、eSIM、超市及票種，並整理消費紀錄與購物清單。</p></article><article><span>04</span><h3>執行與調整</h3><p>記錄旅途中交通、體力與時間變化，依實際情況調整安排。</p></article></div></section>
    <div className="case-layout section-wrap"><article className="case-content">
      <section className="case-section" id="italy-overview"><p className="eyebrow">01 / PROJECT OVERVIEW</p><h2>專案<span>概覽</span></h2><p>這次旅程由我負責整體規劃，需整合跨城市交通、住宿位置、景點開放與預約時段，以及每日活動順序。除了安排想去的地點，也需考量移動時間、景點停留時間、同行者需求與旅程預算。為避免資訊散落在不同網站與對話中，我將規劃拆成兩個互補工具：去趣負責每日行程與時間軸，Notion 則集中管理研究資料、比較結果及執行注意事項。</p><div className="case-card-grid"><article><h3>去趣｜行程與時程</h3><p>將每日景點、餐飲、交通與活動依時間排序，方便快速查看當日安排及地點銜接。</p></article><article><h3>Notion｜資訊與資源</h3><p>以主頁及子頁分類整理景點、交通、住宿、票券、記帳、eSIM、購物與出發準備等資料。</p></article></div></section>
      <section className="case-section" id="italy-schedule"><p className="eyebrow">02 / ITINERARY & SCHEDULE MANAGEMENT</p><h2>行程安排與<span>時程管理</span></h2><p>使用去趣（ChicTrip）建立每日行程，依照時間安排景點、餐飲、交通及住宿移動，並記錄預計停留時間。Notion 的「行程詳細說明」則補充景點介紹、入口位置、交通方式、預約提醒與現場注意事項，讓時間軸與詳細執行資訊相互補足。</p><div className="case-steps"><article><span>01</span><div><h3>安排每日活動順序</h3><p>依地理位置與交通方式安排景點順序，將跨城市移動及住宿 check-in、行李寄放等事項納入每日排程。</p></div></article><article><span>02</span><div><h3>設定停留時間與預約提醒</h3><p>依景點參觀需求安排停留時間，記錄預約時段及建議提早抵達時間，避免只安排景點卻忽略入場與移動流程。</p></div></article><article><span>03</span><div><h3>補充現場執行資訊</h3><p>在 Notion 記錄入口位置、轉乘方式、行李寄放及購票注意事項，降低旅途中重新搜尋資料的成本。</p></div></article></div><div className="case-highlight"><strong>行程規劃工具｜去趣 ChicTrip</strong><p>以每日時間排程呈現旅程安排，搭配 Notion 詳細說明作為行前準備及旅途中查閱依據。</p><a className="text-link" href={itineraryUrl} target="_blank" rel="noreferrer">查看去趣義大利行程 ↗</a></div><div className="case-evidence-grid"><figure className="case-evidence"><img src={asset('/images/italy-travel/chictrip-itinerary.png')} alt="去趣 ChicTrip 義大利跨城市行程地圖總覽" loading="lazy" decoding="async"/><figcaption><strong>整體路線規劃</strong><span>跨城市行程與景點位置總覽</span></figcaption></figure><figure className="case-evidence"><img src={asset('/images/italy-travel/chictrip-rome-0411.png')} alt="去趣 ChicTrip 4 月 11 日羅馬單日行程時間軸" loading="lazy" decoding="async"/><figcaption><strong>單日行程時間軸｜04/11 羅馬</strong><span>依時間排序景點、停留時間與移動安排</span></figcaption></figure></div></section>
      <section className="case-section" id="italy-information"><p className="eyebrow">03 / INFORMATION & RESOURCE MANAGEMENT</p><h2>旅遊資訊與<span>資源管理</span></h2><p>使用 Notion 建立主頁與分類子頁，將原本分散於官方網站、旅遊文章、地圖及其他參考來源的資料集中管理。整理內容不只供查閱，也包含不同方案的比較與實際選擇依據。</p><div className="case-card-grid"><article><h3>交通與票券</h3><ul><li>整理跨城市火車、市區大眾運輸及路線資訊。</li><li>比較景點票種、參觀範圍、價格及購票方式。</li><li>記錄車站移動、轉乘與行李寄放注意事項。</li></ul></article><article><h3>住宿研究</h3><ul><li>整理住宿地點、交通便利性及設施資訊。</li><li>記錄實際入住後的環境、設備與動線心得。</li></ul></article><article><h3>旅遊資源比較</h3><ul><li>比較 eSIM 方案的流量、天數與價格。</li><li>整理不同超市的價格、商品種類與購物特色。</li><li>建立餐廳、咖啡店及伴手禮清單。</li></ul></article><article><h3>資料分類與查閱</h3><p>透過主頁與子頁分類管理景點介紹、實用資訊、交通路線圖、購物要點及出發前注意事項，讓不同類型的資料能快速定位。</p></article></div><div className="case-highlight"><strong>資訊管理工具｜Notion</strong><p>以分類頁面整合行程說明、門票研究、住宿、eSIM、超市比較、餐廳推薦及伴手禮等資料。</p><a className="text-link" href={notionUrl} target="_blank" rel="noreferrer">查看 Notion 義大利規劃資料 ↗</a></div></section>
      <section className="case-section" id="italy-budget"><p className="eyebrow">04 / BUDGET & PRE-TRIP PREPARATION</p><h2>預算紀錄與<span>出發準備</span></h2><p>除了行程與資源研究，也將旅費記帳表、購物清單及出發前檢查項目納入 Notion 管理。記帳表保留實際消費紀錄，方便回顧旅途中各項支出；購物與生活資訊則整理成可在當地查閱的清單。</p><div className="case-card-grid"><article><h3>預算與消費紀錄</h3><p>透過記帳表整理旅途中實際支出，保留消費資訊，作為旅費回顧與不同城市物價觀察的依據。</p></article><article><h3>購物與生活採買</h3><p>事前整理超市比較、商品價格趨勢及伴手禮清單，並在旅途中補充實際購買項目與心得。</p></article><article><h3>出發前檢查</h3><p>建立行前物品檢查清單，並集中整理 eSIM、防盜用品、交通及海外刷卡等注意事項。</p></article></div></section>
      <section className="case-section" id="italy-adjustment"><p className="eyebrow">05 / EXECUTION CHALLENGES & ADJUSTMENTS</p><h2>執行問題與<span>行程調整</span></h2><p>實際旅行時，交通延誤、現場排隊及體力狀況都可能使原定計畫改變。我在 Notion 的行程紀錄中保留實際發生情況與事後心得，並依當下條件調整後續安排。</p><div className="case-steps"><article><span>01</span><div><h3>公車延誤｜重新評估返程方式</h3><p>在佛羅倫斯米開朗基羅廣場附近等候公車時，班次持續延後。透過公車動態資訊掌握狀況，同行者也有人選擇步行前往餐廳，依現場情況分流處理。</p></div></article><article><span>02</span><div><h3>火車班次臨時調整｜確認替代班次</h3><p>佛羅倫斯前往比薩時，車次臨時調整且現場資訊不明顯，錯過原定班次後詢問站務人員，改搭下一班車，並將「再次確認車號與月台資訊」補充為後續提醒。</p></div></article><article><span>03</span><div><h3>行李寄放排隊｜搜尋替代地點</h3><p>抵達比薩後，車站行李寄放服務因人力有限而排隊過久，便即時搜尋附近其他寄放地點，避免壓縮後續景點參觀時間。</p></div></article><article><span>04</span><div><h3>體力與時間不足｜調整景點安排</h3><p>旅途中每日步行量高，部分原定景點因體力或時間不足而取消，改以休息或調整順序為優先，避免為了完成清單而影響整體旅程。</p></div></article></div><div className="case-highlight"><strong>執行中的調整原則</strong><p>保留必要的預約與交通安排，其他行程則依現場交通、排隊狀況及同行者體力彈性調整，並將實際經驗回寫到規劃資料中。</p></div></section>
      <section className="case-section" id="italy-outcome"><p className="eyebrow">06 / OUTCOME & REFLECTION</p><h2>規劃成果與<span>經驗反思</span></h2><p>完成一套結合每日時間軸與分類知識庫的旅遊規劃方式：去趣負責快速掌握每日行程，Notion 負責保存詳細資訊、方案比較、預算紀錄及執行心得。從事前研究、資源整合到旅途中處理變動，讓規劃不只停留在景點清單，而能成為實際執行時可查閱、可調整的依據。</p><div className="case-card-grid"><article><h3>資訊整合</h3><p>將多來源資訊整理成分類明確、可持續補充的規劃文件。</p></article><article><h3>時程與資源管理</h3><p>同步考量交通、預約、停留時間、住宿及預算等限制。</p></article><article><h3>問題分析與應變</h3><p>面對交通與現場狀況變動，判斷影響並調整可變動的行程。</p></article></div><div className="case-highlight"><strong>與專案管理的連結</strong><p>這次自主規劃讓我實際練習需求拆解、資訊分類、資源比較、時程安排、風險預想及執行追蹤；也體會到計畫需要保留彈性，才能在條件改變時持續推進目標。</p></div></section>
    </article><aside className="case-toc"><p>CASE CONTENT</p>{sections.map(([id,label],i)=><a href={`#${id}`} key={id}><span>0{i+1}</span>{label}</a>)}</aside></div>
    <section className="content-section section-wrap case-back"><Link className="text-link" to="/projects">← 返回 Projects</Link></section>
  </>
}

function MarketingExecutionCaseStudy() {
  const sections = [['overview','專案概覽'],['planning','內容與排程規劃'],['channels','數位渠道設定'],['articles','專欄內容'],['reflection','執行方法與收穫']]
  return <>
    <div className="case-breadcrumb section-wrap"><Link to="/projects">Projects</Link><span>/</span><span>行銷企劃與管理執行</span></div>
    <section className="case-hero section-wrap"><div className="case-hero-copy"><p className="eyebrow">PROJECT CASE STUDY · MARKETING EXECUTION</p><h1>行銷企劃與<br/><span>管理執行</span></h1><h2>從內容規劃到數位渠道操作</h2><p className="case-summary">整理行銷企劃工作中的五項代表素材，呈現如何將行銷需求轉化為內容規劃、發布排程、平台功能設定與專欄內容。</p><div className="case-facts"><div><span>相關任職期間</span><strong>十三洋行有限公司｜2024.09 – 2025.04</strong></div><div><span>負責角色</span><strong>行銷企劃</strong></div><div><span>工作範圍</span><strong>跨專案行銷企劃與執行成果整理</strong></div></div><div className="tag-list case-tech"><span>Marketing Planning</span><span>Content Planning</span><span>Social Media</span><span>Digital Channel Setup</span><span>Project Coordination</span></div></div><aside className="case-hero-panel"><span className="case-panel-kicker">MARKETING EXECUTION</span><div className="case-panel-mark">PLAN<br/><em>CREATE</em><br/>DELIVER</div><p>CONTENT · CHANNELS<br/>CAMPAIGN OPERATIONS</p><div className="case-panel-bottom"><span>MARKETING</span><span>2024–2025</span></div></aside></section>
    <section className="case-role-summary section-wrap"><div className="case-role-heading"><p className="eyebrow">MY ROLE · MARKETING PLANNING</p><h2>從規劃到執行，<br/><em>完整負責行銷工作。</em></h2><p className="section-lead">以下五項工作皆由我本人負責，涵蓋內容企劃、排程規劃、視覺需求溝通、平台功能設定與專欄文章製作。</p></div><div className="case-role-grid"><article><span>01</span><h3>需求整理</h3><p>釐清活動目標、內容切角、產品優惠與素材需求，轉換成可執行項目。</p></article><article><span>02</span><h3>內容規劃</h3><p>負責單篇貼文文案與月度內容發布計畫，整理每篇內容的溝通方向。</p></article><article><span>03</span><h3>視覺需求溝通</h3><p>尋找示意圖或製作拼貼參考，整理構圖方向與素材需求，再與設計師溝通。</p></article><article><span>04</span><h3>渠道設定</h3><p>負責 LINE 圖文選單與 Facebook 私訊自動回覆等平台功能設定。</p></article><article><span>05</span><h3>專欄內容</h3><p>負責專欄主題規劃與文章撰寫，將資訊整理成完整易讀的內容。</p></article></div></section>
    <div className="case-layout section-wrap"><article className="case-content">
      <section className="case-section" id="overview"><p className="eyebrow">01 / PROJECT OVERVIEW</p><h2>專案<span>概覽</span></h2><p>這個案例不是單一品牌或單一檔期的專案，而是將行銷企劃工作中可代表執行方法的五份成果整理為一個跨專案作品集。五項素材皆為我實際負責的工作，從需求確認、內容規劃與撰寫，到社群平台功能設定及專欄文章製作，均有實際執行經驗。工作中亦擔任客戶與內部團隊溝通窗口，負責資訊整合、專案時程安排、進度追蹤，以及每月執行成效整理與客戶簡報。</p><div className="case-card-grid"><article><h3>企劃與需求整合</h3><p>依照品牌與行銷目標整理活動方向、內容切角及執行需求。</p></article><article><h3>專案協調</h3><p>整合客戶與內部團隊資訊，安排工作時程並追蹤執行進度。</p></article></div></section>
      <section className="case-section" id="planning"><p className="eyebrow">02 / CONTENT & SCHEDULE PLANNING</p><h2>內容與排程<span>規劃</span></h2><p>將行銷需求拆解為發布時間、貼文種類、廣告目標、預算、活動產品／優惠、內容切角與圖片規格。視覺部分由我先尋找符合主題的示意圖，或將參考素材拼貼整理成方向稿，再與設計師溝通構圖、素材及呈現需求；正式視覺設計則由設計師依據需求製作。</p><div className="case-steps"><article><span>01</span><div><h3>單篇文案規劃</h3><p>以單篇貼文為單位負責文案與圖片需求規劃，包含內容切角、廣告預算、廣告目標與廣告走期。圖片方面，先尋找示意圖或整理拼貼參考，再將視覺方向與設計需求清楚傳達給設計師；另透過縮網址追蹤點擊次數。</p></div></article><article><span>02</span><div><h3>月規劃呈現</h3><p>以月度規劃表整合日期、貼文種類、廣告目標、預算、排程、產品／優惠、內容切角、圖片規劃與參考圖，讓設計師及執行團隊能依據明確的內容與視覺需求進行後續製作。</p></div></article></div><div className="case-flow"><div><span>確認行銷需求</span><strong>→</strong><span>規劃文案切角</span><strong>→</strong><span>蒐集／拼貼視覺參考</span><strong>→</strong><span>與設計師溝通</span><strong>→</strong><span>設計製作</span></div></div><EvidenceGallery title="月度內容規劃表" items={[{title:'月度內容規劃表',image:'/images/marketing-execution/evidence-1.png'}]} layout="single" /></section>
      <section className="case-section" id="channels"><p className="eyebrow">03 / DIGITAL CHANNEL SETUP</p><h2>數位渠道<span>設定</span></h2><p>除社群內容規劃外，也執行社群平台功能設定，協助品牌整理使用者接觸入口與常見訊息回覆方式。</p><div className="case-card-grid"><article><h3>LINE 圖文選單</h3><p>設定 LINE 圖文選單，將常用服務或資訊入口整合至圖像化選單，並包含關鍵字設定。</p></article><article><h3>Facebook 私訊自動回覆</h3><p>設定 Facebook 私訊自動回覆功能，協助處理使用者透過粉絲專頁傳送訊息時的初步回應。</p></article></div><EvidenceGallery title="社群平台功能設定" items={[{title:'LINE 圖文選單與關鍵字設定',image:'/images/marketing-execution/evidence-2.png'},{title:'Facebook 私訊自動回覆設定',image:'/images/marketing-execution/evidence-3.png'}]} layout="pair" /></section>
      <section className="case-section" id="articles"><p className="eyebrow">04 / EDITORIAL CONTENT</p><h2>專欄<span>文章</span></h2><p>透過專欄文章整理品牌或產品相關資訊，以較完整的內容形式補充社群貼文溝通，呈現不同於短篇社群文案的內容規劃與編輯方式。</p><EvidenceGallery title="專欄文章｜鞋墊比一比" items={[{title:'鞋墊比一比｜文章內容',image:'/images/marketing-execution/evidence-4.png'},{title:'鞋墊比一比｜市售與配置鞋墊比較',image:'/images/marketing-execution/evidence-5.png'}]} layout="pair" /></section>
      <section className="case-section" id="reflection"><p className="eyebrow">05 / EXECUTION & REFLECTION</p><h2>執行方法與<span>收穫</span></h2><div className="case-highlight"><strong>將需求轉化為明確的執行資訊</strong><p>月規劃表將時間、目標、預算、內容與設計需求放在同一份規劃中；單篇文案規劃則進一步明確單篇內容的執行細節。這些整理方式有助於讓不同角色理解交付內容，降低資訊落差。</p></div><p>這些素材分別來自行銷企劃工作中的不同任務，適合用來呈現內容規劃、排程管理、平台設定與內容編輯等實務能力；不將其包裝為同一品牌、同一檔期的完整活動成果。</p></section>
      <div className="case-back"><Link className="text-link" to="/projects">← 返回所有專案</Link></div>
    </article><aside className="case-toc"><p>本頁導覽</p>{sections.map(([id,label],i)=><a href={`#${id}`} key={id}><span>0{i+1}</span>{label}</a>)}</aside></div>
  </>
}

function EvidenceGallery({ title, items, layout = 'single' }) {
  return <div className={`evidence-gallery-wrap evidence-gallery-${layout}`}><div className="evidence-gallery-heading"><h3>{title}</h3></div><div className="evidence-gallery">{items.map((item) => <figure className="evidence-gallery-item" key={item.title}><div className="evidence-image-frame">{item.image ? <img src={item.image} alt={item.title} loading="lazy" decoding="async"/> : <div className="evidence-placeholder">實際圖片待補</div>}</div><figcaption>{item.title}</figcaption></figure>)}</div></div>
}

function ChineseLearningGallery() {
  const works = [
    { src: asset('/平面相關/齡活/水果.png'), title: '超市買水果', desc: '以超市購物情境介紹常見水果名稱與相關詞彙，幫助學員學習生活中會用到的華語。' },
    { src: asset('/平面相關/齡活/小測驗.png'), title: '華語小測驗', desc: '以簡短題目引導學員回想貼文內容並參與留言互動。' },
  ]
  const facebookScreenshots = [
    asset('/image(20261229-071549).webp'),
    asset('/image(20261229-071600).webp'),
    asset('/image(20261229-071610).webp'),
    asset('/image(20261229-071626).webp'),
  ]
  return <div className="chinese-learning-gallery"><div className="evidence-carousel-heading"><h3>實際社群教學素材</h3><span>SELECTED CONTENT DESIGN</span></div><div className="chinese-learning-grid">{works.map((work) => <figure className="chinese-learning-item" key={work.src}><div className="image-preview-trigger"><img src={work.src} alt={work.title} loading="lazy" decoding="async" /></div><figcaption><strong>{work.title}</strong><p>{work.desc}</p></figcaption></figure>)}</div><div className="case-resource-links"><strong>完整教學圖卡</strong><Link to="/creative-works/social/chinese-learning-cards">查看華語教學圖卡完整作品 ↗</Link></div><div className="facebook-post-evidence"><div className="evidence-carousel-heading"><h3>Facebook 貼文實際呈現</h3><span>FACEBOOK POST PREVIEW</span></div><p className="facebook-post-note">以下依貼文畫面順序呈現，展示教學內容在 Facebook 社群中的實際發布樣貌。</p><Swiper modules={[Navigation, Pagination]} navigation pagination={{ clickable: true }} slidesPerView={1} spaceBetween={16} className="facebook-post-carousel">{facebookScreenshots.map((src, index) => <SwiperSlide key={src}><figure className="facebook-post-item"><div className="image-preview-trigger"><img src={src} alt={`Facebook 貼文畫面 ${index + 1}`} loading="lazy" decoding="async" /></div><figcaption>Facebook 貼文畫面 {String(index + 1).padStart(2, '0')} ／ {String(facebookScreenshots.length).padStart(2, '0')}</figcaption></figure></SwiperSlide>)}</Swiper></div></div>
}

function ChineseMarketingCaseStudy() {
  const sections = [['overview','專案概覽'],['strategy','行銷企劃與內容策略'],['team','跨國團隊管理'],['workflow','工作制度與流程建立'],['coordination','問題處理與資源協調'],['results','成效追蹤與專案反思']]
  return <>
    <div className="case-breadcrumb section-wrap"><Link to="/projects">Projects</Link><span>/</span><span>華語學習社團行銷計畫</span></div>
    <section className="case-hero section-wrap"><div className="case-hero-copy"><p className="eyebrow">PROJECT CASE STUDY · MARKETING PROJECT</p><h1>華語學習<br/><span>社團行銷計畫</span></h1><h2>跨國社群團隊管理與行銷專案執行</h2><p className="case-summary">參與勞動部移工數位學習計畫，負責四國編輯團隊協調與工作流程建立，並執行行銷企劃、社群內容及品牌視覺相關工作。</p><div className="case-facts"><div><span>專案期間</span><strong>2024.03 – 2025.12</strong></div><div><span>任職期間</span><strong>2024.02 – 2024.07</strong></div><div><span>團隊規模</span><strong>4 位跨國編輯（印尼、菲律賓、越南、泰國）</strong></div><div><span>負責角色</span><strong>社群社團督導／行銷企劃執行</strong></div><div><span>專案類型</span><strong>政府採購案 · 社群行銷</strong></div></div><div className="tag-list case-tech"><span>Marketing Planning</span><span>Content Strategy</span><span>Team Coordination</span><span>Workflow Design</span><span>Performance Tracking</span></div></div><aside className="case-hero-panel campaign-case-panel"><span className="case-panel-kicker">PROJECT AT A GLANCE</span><div className="case-panel-mark">MIGRANT<br/><em>LEARNING</em><br/>GARDEN</div><p>CHINESE LEARNING<br/>CONTENT · COMMUNITY</p><div className="case-panel-bottom"><span>MARKETING PROJECT</span><span>2024</span></div></aside></section>
    <section className="case-role-summary section-wrap"><div className="case-role-heading"><p className="eyebrow">MY ROLE · PROJECT EXECUTION</p><h2>整合品牌、內容、人力與流程，<br/><em>推動跨國行銷專案執行。</em></h2></div><div className="case-role-grid"><article><span>01</span><h3>品牌與視覺設計</h3><p>負責 Logo、主視覺、品牌色彩定調及宣傳海報設計，建立專案整體視覺識別。</p></article><article><span>02</span><h3>企劃與內容</h3><p>參與行銷計畫討論，發想社群內容、製作教學圖像並撰寫貼文文案。</p></article><article><span>03</span><h3>團隊管理</h3><p>分配四國編輯任務，提供內容方向與規格，審核成果並追蹤進度。</p></article><article><span>04</span><h3>制度與流程</h3><p>從零整理工作規範、任務交付方式、檔案管理與日常回報流程。</p></article><article><span>05</span><h3>資源與成效</h3><p>媒合影片拍攝人選，聯繫並確認合作意願；追蹤社群數據與執行成果。</p></article></div></section>
    <div className="case-layout section-wrap"><article className="case-content">
      <section className="case-section" id="overview"><p className="eyebrow">01 / PROJECT OVERVIEW</p><h2>專案<span>概覽</span></h2><p>本案為勞動部勞動力發展署委託辦理的「113 年至 114 年移工數位學習計畫」之社群媒體行銷企劃。計畫背景來自移工與雇主之間常見的語言溝通問題，透過線上華語教學影片、社群學習資源及相關課程活動，提升移工在臺灣生活與工作上的華語溝通能力，進一步協助其融入臺灣社會。</p><div className="case-card-grid"><article><h3>專案目標</h3><p>以印尼、菲律賓、越南及泰國移工為主要受眾，建立多語言學習社群，增加華語學習資源的觸及與參與，並改善日常生活及工作情境中的溝通。</p></article><article><h3>我的參與方式</h3><p>與主管分工討論及撰寫行銷企劃，並負責四國社群內容執行與跨國編輯團隊管理；後續各項工作方法與執行細節，分別於下列區塊說明。</p></article><article><h3>主要執行平台</h3><ul><li>印尼、菲律賓、越南、泰國 Facebook 社團</li><li>移學園 Facebook 粉絲專頁與 Instagram</li><li>LINE 社群及其他移工相關社群</li></ul></article><article><h3>團隊組成</h3><p>由印尼、菲律賓、越南、泰國各一位編輯組成四人團隊，透過 LINE 與當面溝通協調工作。</p></article></div><div className="case-highlight"><strong>企劃書設定的主要指標（非個人實際成果數據）</strong><p>每期每個社團 500 人次、8 期合計 4,000 人次；每週至少發布 2 則母語版華語教學圖文；每月每個社團至少 2 次直播、每次至少 1 小時；40 支教學影片合計至少 80,000 次觀看，並安排學習自我評量與影片滿意度調查。</p></div></section>
      <section className="case-section" id="strategy"><p className="eyebrow">02 / MARKETING PLANNING & CONTENT STRATEGY</p><h2>行銷企劃與<span>內容策略</span></h2><p>依據四國移工的華語學習需求，與主管分工討論及撰寫行銷企劃，再將策略轉化為社群貼文、教學圖卡與直播主題。內容規劃涵蓋教育、互動、視覺、情感連結、活動宣傳及學員回饋六個方向，兼顧實用學習與社群參與；我也負責專案 Logo、主視覺、品牌色彩及宣傳海報設計。</p><div className="case-highlight"><strong>品牌識別與視覺設計</strong><p>負責專案 Logo 設計、主視覺規劃、品牌色彩定調，以及華語學習社團與照顧服務員學科訓練的宣傳海報設計。完整設計作品與不同版本整理於 Creative Works。</p><Link className="text-link" to="/creative-works/branding/chinese-branding">查看品牌識別、主視覺與宣傳海報作品 →</Link></div><div className="case-card-grid"><article><h3>六類內容策略</h3><ul><li>教育性：日常用語與實用詞彙</li><li>互動性：情境對話及留言練習</li><li>視覺性：圖表、插圖與懶人學習內容</li><li>情感連結：移工學習故事與經驗</li><li>活動宣傳：課程及成果分享會</li><li>回饋聆聽：問卷與開放討論</li></ul></article><article><h3>六個月課程主題</h3><ul><li>漢語拼音入門</li><li>日常生活華語對話</li><li>用餐與購物實用華語</li><li>緊急時刻必學華語</li><li>休閒娛樂出去玩的華語</li><li>跨文化職場溝通技巧</li></ul></article><article><h3>社群圖文製作流程</h3><p>我先依照企劃主題發想內容、製作教學圖像並撰寫中文文案，再交由四國編輯翻譯圖片文字與貼文內容；收到各語言版本後，檢查內容是否符合原始主題與資訊，再協作安排發布。</p></article><article><h3>直播內容協作</h3><p>我負責提出直播主題，由其中一位編輯撰寫內容初稿；我審核主題與內容後，再將確認版本交由其他國家編輯翻譯，讓各社團依各自語言發布。</p></article></div><div className="case-highlight"><strong>發布節奏與平台分工</strong><p>企劃規劃每週至少發布 2 次圖文，原則上安排於週二、週五中午，四國社團同步發文；直播規劃為每個國家社團每月至少 2 次、每次至少 1 小時；四國社團合計每月至少 8 場，並依各國受眾需求安排不同時段。Facebook 作為主要社群互動與直播管道，並搭配 Instagram、LINE 及其他移工社群擴大觸及。</p></div><div className="case-card-grid"><article><h3>招生與啟動｜第 1 個月</h3><p>推廣招生、完成註冊報名並建立學員名單。</p></article><article><h3>學習動機提升｜第 2 個月</h3><p>透過會員分級、獎勵及互動活動鼓勵持續參與。</p></article><article><h3>進度追蹤｜第 3–5 個月</h3><p>掌握學習進度，提供持續支援及個別輔導。</p></article><article><h3>回饋與成果回收｜第 6–7 個月</h3><p>進行滿意度調查、整理回饋並規劃成果發表。</p></article></div><ChineseLearningGallery /></section>
      <section className="case-section" id="team"><p className="eyebrow">03 / CROSS-BORDER TEAM COORDINATION</p><h2>跨國團隊<span>管理</span></h2><p>我直接管理印尼、菲律賓、越南及泰國各一位編輯。由我統整中文內容方向與素材，再將工作拆分為各國翻譯、內容確認及發布任務，分別說明交付格式與期限。管理重點不只是追蹤任務是否完成，也包含確認不同語言版本是否保留原始教學重點，讓四個社團能依共同規劃推進。</p><div className="case-steps"><article><span>01</span><div><h3>任務分配與說明</h3><p>先確認當週貼文主題與中文內容，再將翻譯工作分配給四國編輯，清楚交代圖片文字、貼文內容、格式及交付期限，讓每位編輯知道需要完成的項目與交付標準。</p></div></article><article><span>02</span><div><h3>內容製作與翻譯協作</h3><p>我負責內容發想、中文文案及教學圖像，四國編輯依各自受眾語言翻譯圖片文字與貼文內容。這樣能由同一份中文內容作為共同基準，再轉換成四種語言版本。</p></div></article><article><span>03</span><div><h3>審核與進度追蹤</h3><p>收到各國編輯交付的翻譯版本後，我負責檢查主題、資訊及格式是否符合原始規劃；如有內容偏離或資訊需要調整，便指出具體修正處，再確認更新版本，完成後才進入發布協作。</p></div></article></div><div className="case-highlight"><strong>跨國協作的管理方式</strong><p>主要透過 LINE 與當面溝通處理任務說明、翻譯疑問、內容確認及進度提醒；遇到需要調整的內容時，直接說明問題與修改方向，降低不同語言版本在理解及執行上的落差。</p></div></section>
      <section className="case-section" id="workflow"><p className="eyebrow">04 / WORKFLOW & PROCESS MANAGEMENT</p><h2>工作制度與<span>流程建立</span></h2><p>為了讓四國編輯有一致的工作依據，我從零整理並制定《注意事項、公告、規則》，將任務交付、時程回報、文件管理、貼文格式與直播執行方式明確化，並實際落實於團隊日常工作。</p><div className="case-card-grid"><article><h3>任務與時程管理</h3><ul><li>透過 Trello 指派任務並標示完成期限。</li><li>要求成員更新任務狀態及實際完成日期。</li><li>追蹤任務進度，並要求成員在預期延遲時提前回報。</li></ul></article><article><h3>工作紀錄與回報</h3><ul><li>建立每日工作日誌，記錄任務、進度、工時與臨時交辦。</li><li>定期回報社團人數及宣傳管道。</li><li>透過內部簽核彙整工作資訊。</li></ul></article><article><h3>文件與內容規格</h3><ul><li>制定檔名及雲端歸檔規則。</li><li>統一貼文標題、內文、重點／生詞與語言順序。</li><li>明確規範直播頻率、腳本及執行安排。</li></ul></article><article><h3>問題彙整與知識共享</h3><p>建立學員問題彙整方式，整理已回覆及待確認問題，讓各國編輯能參考確認過的回覆內容。</p></article></div><div className="case-flow"><div><span>任務指派</span><strong>→</strong><span>編輯執行</span><strong>→</strong><span>內容檢核</span><strong>→</strong><span>修正交付</span><strong>→</strong><span>歸檔與回報</span></div></div><div className="case-highlight"><strong>管理文件的公開呈現</strong><p>基於內部工作文件涉及帳號與作業資訊，作品集僅呈現我建立的制度與流程，不公開原始管理文件及工作日誌。</p></div></section>
      <section className="case-section" id="coordination"><p className="eyebrow">05 / CHALLENGES & RESOURCE COORDINATION</p><h2>問題處理與<span>資源協調</span></h2><div className="case-card-grid"><article><h3>跨國內容交付與進度控管</h3><p><strong>管理挑戰：</strong>同一份社群內容需完成四種語言版本，任何一國翻譯進度落後，都可能影響該社團的發布安排。</p><p><strong>處理方式：</strong>透過 Trello 指派各國任務、標示期限並追蹤狀態；要求編輯更新實際完成日，若預期延遲則提前回報，再依進度提醒及協調後續交付。</p></article><article><h3>翻譯內容與原始企劃不一致</h3><p><strong>管理挑戰：</strong>跨語言轉換時，需要確認各版本仍符合原始主題、教學重點及內容規格。</p><p><strong>處理方式：</strong>以中文內容及事先提供的規格作為檢核基準，整理偏離主題或資訊不完整之處，請編輯修正並確認版本後再安排發布。</p></article></div><h3 className="case-subheading">影片拍攝人選媒合</h3><p>因應華語教學影片拍攝需求，我負責尋找及聯繫合適人選，透過網路、朋友與朋友介紹等管道拓展人選來源，並主動確認合作意願。最後成功媒合實際參與拍攝的人員，補足專案所需的人力資源。此項工作範圍為人選開發與聯繫，不包含影片腳本、教學內容或拍攝流程規劃。</p></section>
      <section className="case-section" id="results"><p className="eyebrow">06 / PERFORMANCE TRACKING & REFLECTION</p><h2>成效追蹤與<span>專案反思</span></h2><p>執行期間，我會檢視社群平台後台的整體數據，包含觸及、互動、社團及粉絲人數變化、貼文表現與影片觀看情形，藉此掌握各平台及內容的推廣狀況，並作為後續宣傳安排的參考。例如，觀察內容表現是否需要加強推廣，或是否有追加廣告預算的必要。原企劃亦規劃透過學習自我評量及影片滿意度問卷蒐集學員回饋，作為檢視學習參與及內容品質的方式。</p><div className="case-card-grid"><article><h3>後台數據與推廣評估</h3><ul><li>檢視社群後台各項數據與整體表現。</li><li>觀察觸及、互動及社群人數變化。</li><li>比較貼文表現與影片觀看情形。</li><li>依數據判斷是否需要加強宣傳。</li><li>評估是否有增加廣告投放預算的必要。</li></ul></article><article><h3>專案執行結果</h3><p>任職期間依照合約要求推進所負責的行銷與社群工作，未因未達約定目標而產生違約情形。由於目前未取得完整原始數據，本文不列出實際成效數值或宣稱超標；企劃書所列 KPI 僅作為原定目標說明，不代表個人任職期間的實際成果。</p></article></div><div className="case-highlight"><strong>專案管理上的收穫</strong><p>這段經驗讓我實際參與跨國團隊管理、交付期限控管、內容品質檢核、外部人力媒合及社群成效追蹤。我學到，專案執行不能只依賴口頭溝通，而需要將任務範圍、交付標準、期限與回報方式制度化；同時持續檢視執行資訊，才能及早辨識進度或內容上的落差，協調團隊採取後續行動。</p></div></section>
      <div className="case-back"><Link className="text-link" to="/projects">← 返回所有專案</Link></div>
    </article><aside className="case-toc"><p>本頁導覽</p>{sections.map(([id,label],i)=><a href={`#${id}`} key={id}><span>0{i+1}</span>{label}</a>)}</aside></div>
  </>
}

function CatReviewCaseStudy() {
  const sections = [
    ['overview', '專案概覽'],
    ['requirements', '需求分析與規劃'],
    ['management', '專案管理與時程'],
    ['collaboration', '團隊協作與開發流程'],
    ['development', '個人開發與問題解決'],
    ['retrospective', '測試、交付與反思'],
  ]
  return <>
    <div className="case-breadcrumb section-wrap"><Link to="/projects">Projects</Link><span>/</span><span>喵皇御膳房</span></div>
    <section className="case-hero section-wrap">
      <div className="case-hero-copy">
        <p className="eyebrow">PROJECT CASE STUDY · TEAM PROJECT</p>
        <h1>喵皇<span>御膳房</span></h1>
        <h2>寵物食品探索與知識分享平台</h2>
        <p className="case-summary">以寵物食品資訊探索為核心，整合食品分類、知識文章、使用者投稿與會員功能，協助飼主更有效率地查找與整理貓咪飲食資訊。</p>
        <div className="case-facts">
          <div><span>專案期間</span><strong>2025.12 – 2026.03</strong></div>
          <div><span>團隊規模</span><strong>4 人</strong></div>
          <div><span>負責角色</span><strong>Team Leader / Frontend Developer</strong></div>
        </div>
        <div className="tag-list case-tech"><span>React</span><span>Vite</span><span>Bootstrap 5</span><span>SCSS</span><span>Axios</span><span>React Hook Form</span><span>React Router</span><span>json-server</span></div>
        <div className="case-actions"><a className="button button-dark" href="https://catreview-frontend.onrender.com/" target="_blank" rel="noreferrer">查看專案網站 ↗</a><a className="text-link" href="https://github.com/tiffany871205/catReviewWebsite-Official" target="_blank" rel="noreferrer">GitHub 原始碼 ↗</a><a className="text-link" href="https://app.notion.com/p/3c1b4a0ac65080388ef9e3cbdb86512b" target="_blank" rel="noreferrer">Notion 開發帳號整理 ↗</a></div>
      </div>
      <aside className="case-hero-panel"><span className="case-panel-kicker">PROJECT AT A GLANCE</span><div className="case-panel-mark">CAT<br/><em>REVIEW</em></div><p>FOOD EXPLORATION<br/>KNOWLEDGE · COMMUNITY</p><div className="case-panel-bottom"><span>TEAM PROJECT</span><span>2026</span></div></aside>
    </section>
    <section className="case-role-summary section-wrap" aria-label="專案管理職責摘要"><div className="case-role-heading"><p className="eyebrow">MY ROLE · PROJECT MANAGEMENT</p><h2>從規劃到驗證，<br/><em>推動專案持續前進。</em></h2></div><div className="case-role-grid"><article><span>01</span><h3>規劃與拆解</h3><p>整理需求、規劃頁面，將功能拆分為可執行的任務。</p></article><article><span>02</span><h3>時程與進度</h3><p>運用 Notion 看板與時程規劃，掌握任務狀態及開發進度。</p></article><article><span>03</span><h3>團隊協作</h3><p>協調成員分工、處理開發依賴，透過 Mock Data 支援平行開發。</p></article><article><span>04</span><h3>品質與驗證</h3><p>參與 PR Review、實際操作測試，追蹤問題修正與結果確認。</p></article></div></section>
    <div className="case-layout section-wrap">
      <article className="case-content">
        <section className="case-section" id="overview"><p className="eyebrow">01 / PROJECT OVERVIEW</p><h2>專案<span>概覽</span></h2><div className="case-card-grid"><article><h3>專案背景與動機</h3><p>在選購貓咪罐頭與飼料時，飼主常需花費大量時間比對與閱讀資料，卻可能面臨資訊不完整、內容過時，甚至受到商業宣傳影響等問題。當時市面上缺乏一個中立透明、可自由篩選且具備豐富知識內容的平台，協助飼主更有效率地查找與評估食品資訊。因此，我們打造這個網站，希望成為一個「選品有依據、購買有信心」的貓咪食品資料整合平台，陪伴飼主一起「理性挑食」。</p></article><article><h3>產品定位</h3><p>以「食品探索 × 知識學習 × 經驗分享」為核心，提供食品查詢、飼養知識與使用者交流功能。</p></article><article><h3>專案目標</h3><ul><li>整合食品分類與詳細資訊，建立清楚的探索流程。</li><li>透過知識文章整理飼養與飲食相關內容。</li><li>開放使用者投稿，持續補充食品資料，擴充平台資料庫。</li><li>提供留言功能，讓飼主分享實際使用經驗與個人想法，作為其他飼主參考。</li></ul></article><article><h3>規劃功能範圍</h3><ul><li>膳食探索：食品分類、列表與詳細資訊。</li><li>喵皇學堂：知識文章分類與閱讀。</li><li>我要投稿：由使用者提供食品資料，協助擴充平台資料庫。</li><li>留言功能：分享實際使用經驗與想法。</li><li>會員系統：個人資料、收藏與投稿紀錄管理。</li></ul><p>以上為專案規劃的功能範圍；投稿紀錄頁面已完成介面，使用 Mock Data 呈現，投稿 API 尚未整合。</p></article></div><div className="case-test-access"><div><span className="eyebrow">TRY THE WEBSITE</span><h3>網站測試帳號</h3><p>可使用以下帳號登入，體驗會員相關功能。</p></div><div className="case-credentials"><span>帳號 <strong>test123@gmail.com</strong></span><span>密碼 <strong>password123</strong></span></div></div></section>
        <section className="case-section" id="requirements"><p className="eyebrow">02 / REQUIREMENT ANALYSIS</p><h2>需求分析與<span>規劃</span></h2><p>專案初期由我提出主題與初始概念，並獨立負責競品研究：蒐集數個相關網站進行瀏覽與分析，再於團隊討論時分享觀察，作為平台功能規劃與需求討論的參考。功能範圍與優先順序則由團隊共同討論確認。</p><div className="case-highlight"><strong>需求整理產出</strong><div className="tag-list"><span>User Stories</span><span>Flowchart</span><span>Wireframe</span><span>Meeting Notes</span></div><p>在團隊討論確認功能需求後，我依照需求規劃頁面結構，親自製作首頁及會員中心 Wireframe，再提供團隊討論與確認，協助成員對齊頁面配置與功能方向。</p></div><div className="case-resource-links"><strong>規劃與設計文件</strong><a href="https://miro.com/app/board/uXjVJjdU1is=/" target="_blank" rel="noreferrer">專案框架 Miro ↗</a><a href="https://miro.com/app/board/uXjVGROuJZk=/" target="_blank" rel="noreferrer">資料分析 Miro ↗</a><a href="https://www.figma.com/design/pWcXnsblDVSIJGhoXTnmjn/-A-7-%E5%96%B5%E7%9A%87%E5%BE%A1%E8%86%B3%E6%88%BF?node-id=3250-232" target="_blank" rel="noreferrer">Figma 第一版設計（含首頁）↗</a><a href="https://www.figma.com/design/198wx3YDEyme0RXfYVuPkf/%F0%9F%90%88%E2%80%8D%E2%AC%9B--D-1-%E5%96%B5%E7%9A%87%E5%BE%A1%E8%86%B3%E6%88%BF?node-id=0-1&p=f" target="_blank" rel="noreferrer">Figma 正式版設計 ↗</a></div></section>
        <section className="case-section" id="management"><p className="eyebrow">03 / PROJECT MANAGEMENT</p><h2>專案管理與<span>時程</span></h2><p>專案期間為 2025 年 12 月至 2026 年 3 月，前期進行主題發想、競品研究與需求規劃，正式開發約九週。我透過 Notion 管理專案，使用 Kanban 看板整理任務狀態與負責成員，並搭配 Gantt Chart 規劃及追蹤開發時程。</p><div className="case-steps"><article><span>01</span><div><h3>前期規劃｜2025.12</h3><p>進行專案發想、競品研究與需求討論，逐步確認平台方向及預計開發的功能。</p></div></article><article><span>02</span><div><h3>開發執行｜2026.01 起</h3><p>依照功能與頁面範圍拆分工作，確認負責項目及彼此的開發依賴，並持續掌握成員進度；遇到阻礙時先了解原因，再討論調整方式或協助排除。</p></div></article><article><span>03</span><div><h3>範圍取捨</h3><p>團隊討論後取消星等評分功能，保留文字留言，將有限時間投入較能完成且符合平台目的的功能。</p></div></article></div><div className="case-resource-links"><strong>專案管理紀錄</strong><a href="https://app.notion.com/p/2bab4a0ac65080ac9124f2b3eff4ea0c" target="_blank" rel="noreferrer">Notion 專案管理資料庫 ↗</a></div></section>
        <section className="case-section" id="collaboration"><p className="eyebrow">04 / TEAM COLLABORATION</p><h2>團隊協作與<span>開發流程</span></h2><h3>以 Mock Data 維持平行開發</h3><p>開發期間曾遇到團隊成員未能持續參與、負責頁面尚未完成的情況，而該頁面的資料又會影響我負責頁面的開發與串接。為避免等待前置頁面完成而使自己的工作停滯，我提出先使用 Mock Data 模擬所需資料，讓自己可以先完成頁面與互動，待實際資料或 API 可用後再進行串接。</p><div className="case-flow"><div><span>前置頁面未完成</span><strong>→</strong><span>確認所需資料</span><strong>→</strong><span>建立 Mock Data</span><strong>→</strong><span>先行開發自己的頁面</span></div></div><p>為了讓團隊能使用一致的資料格式，我也協助建立資料模板，並將食品分類、食品總覽、食品詳細、專欄分類、專欄總覽、專欄詳細及收藏功能等資料規格整理到 Notion，讓不同頁面可以依照相同結構進行開發，降低資料格式不一致造成的整合問題。</p><div className="case-resource-links"><strong>資料規格與開發規範</strong><a href="https://app.notion.com/p/2ecb4a0ac65080fe989cdc5176435c6a" target="_blank" rel="noreferrer">Notion 資料統整 ↗</a><a href="https://dbdiagram.io/d/697c8c2dbd82f5fce22114dc" target="_blank" rel="noreferrer">資料結構與路由資料表 ↗</a><a href="https://app.notion.com/p/2f2b4a0ac65080109572c30b2a521a0a" target="_blank" rel="noreferrer">Development Guide 開發規範 ↗</a></div></section>
        <section className="case-section" id="development"><p className="eyebrow">05 / DEVELOPMENT & PROBLEM SOLVING</p><h2>個人開發與<span>問題解決</span></h2><p>除了團隊協調與進度管理，我也實際參與前端開發，負責首頁、Header、Footer、RWD、Routing，以及會員中心的部分功能。以下整理較具代表性的開發與問題處理內容。</p><div className="case-card-grid case-development-grid"><article><h3>頁面與共用版型</h3><p>完成首頁、Header、Footer 與響應式版面，建立主要頁面導覽；並負責會員中心的個人資料、收藏紀錄與留言紀錄等功能頁面。</p></article><article><h3>會員資料同步</h3><p>處理會員暱稱更新後，歷史留言顯示資訊未同步的問題，透過 Axios 與 Promise.all 批次更新相關留言資料，維持會員資料與既有留言的一致性。</p></article><article><h3>會員帳號刪除與資料清理</h3><p>依資料規則處理不同類型的會員資料：審核通過的投稿保留內容，解除會員關聯並標記為「已刪除擁有者」；未通過投稿、留言與收藏則依規則刪除。先清理各類關聯資料，再刪除 users 主資料，降低資料殘留與關聯斷裂的風險。</p></article><article><h3>會員紀錄整合與狀態處理</h3><p>整合留言、收藏、投稿、會員主資料與分類資料，將不同來源轉換為固定欄位格式（如 title、date、status、targetPath），並抽離搜尋、排序與分頁邏輯供頁面共用。同時處理 loading、錯誤 fallback 與空狀態，讓不同資料情境都有明確回饋。</p></article><article><h3>導覽與 Modal 互動修正</h3><p>處理導覽至註冊頁後，登入 Modal 無法正常首次開啟，以及 Modal 關閉後頁面捲動狀態未正確恢復、點擊背景區域無法關閉等問題。依照實際操作情境逐項排查並修正互動，再重新測試頁面跳轉、開啟與關閉流程。</p></article><article><h3>投稿紀錄頁面</h3><p>完成投稿紀錄頁面介面，當時以 Mock Data 呈現；投稿 API 並未完成整合。</p></article></div></section>
        <section className="case-section" id="retrospective"><p className="eyebrow">06 / TESTING & RETROSPECTIVE</p><h2>測試、交付與<span>反思</span></h2><p>我會在 GitHub Pull Request 中檢視組員提交的程式碼，並實際操作頁面確認功能與畫面行為，再於 PR 留下具體修改建議。若問題涉及較多版面細節或需要較完整的說明，則另整理成文件，附上畫面與調整方向，再透過 Discord 與組員溝通。</p><p>檢視範圍除了功能是否正常，也包含 RWD 版面、元件互動、語意標籤、間距與視覺一致性等細節；修正後再確認問題是否排除。</p><div className="case-resource-links"><strong>PR Review 實際紀錄</strong><a href="https://app.notion.com/p/27eb4a0ac6508030b6b7d0672bfbe102" target="_blank" rel="noreferrer">網頁修改建議紀錄 ↗</a><a href="https://app.notion.com/p/281b4a0ac6508063aae5d4cfec980180" target="_blank" rel="noreferrer">食品頁面修改建議紀錄 ↗</a></div><p>這次專案讓我從團隊帶領與前端實作兩個角度理解開發流程，也更清楚專案管理需要持續處理需求、依賴關係、團隊溝通與品質確認，而不只是追蹤任務是否完成。</p></section>
        <div className="case-back"><Link className="text-link" to="/projects">← 返回所有專案</Link></div>
      </article>
      <aside className="case-toc"><p>本頁導覽</p>{sections.map(([id, label], i) => <a href={`#${id}`} key={id}><span>0{i + 1}</span>{label}</a>)}</aside>
    </div>
  </>
}


function ExpenseTrackerCaseStudy() {
  const sections = [['overview','專案概覽'],['modal','Modal 錯誤處理與資料保留'],['billing','信用卡合併帳單核對'],['sync','跨裝置同步與覆寫風險'],['reflection','協作方式與反思']]
  return <>
    <div className="case-breadcrumb section-wrap"><Link to="/projects">Projects</Link><span>/</span><span>日日帳</span></div>
    <section className="case-hero section-wrap"><div className="case-hero-copy"><p className="eyebrow">PROJECT CASE STUDY · PERSONAL PROJECT</p><div className="case-status-label">PRIVATE PROJECT</div><h1>日日帳 <span>Expense Tracker.</span></h1><h2>個人記帳管理系統</h2><p className="case-summary">從實際使用情境出發，持續整理記帳需求、發現系統問題，並透過與 AI 討論、驗證及迭代，逐步改善產品體驗與資料處理流程。</p><div className="case-facts"><div><span>專案類型</span><strong>個人專案 · Private</strong></div><div><span>我的角色</span><strong>需求整理 · 問題分析 · AI 協作 · 測試驗證</strong></div><div><span>核心方向</span><strong>記帳流程 · 帳務核對 · 資料安全</strong></div></div></div><aside className="case-hero-panel"><span className="case-panel-kicker">PERSONAL PROJECT</span><div className="case-panel-mark">DAILY<br/><em>LEDGER</em></div><p>TRACK · REVIEW<br/>IMPROVE · REPEAT</p><div className="case-panel-bottom"><span>EXPENSE TRACKER</span><span>迭代紀錄</span></div></aside></section>
    <section className="case-role-summary section-wrap"><div className="case-role-heading"><p className="eyebrow">MY ROLE · PROJECT EXECUTION</p><h2>從真實使用問題出發，<br/><em>釐清需求並驗證改善。</em></h2></div><div className="case-role-grid"><article><span>01</span><h3>需求釐清</h3><p>從實際記帳情境整理付款方式、帳單核對與資料同步需求。</p></article><article><span>02</span><h3>問題分析</h3><p>透過畫面、操作步驟與 DevTools 資訊定位問題。</p></article><article><span>03</span><h3>AI 協作</h3><p>將需求拆解成可討論與執行的修改項目，反覆確認方案。</p></article><article><span>04</span><h3>測試驗證</h3><p>依照預期情境測試修改結果，並保留尚未完成或待確認的項目。</p></article></div></section>
    <div className="case-layout section-wrap"><article className="case-content">
      <section className="case-section" id="overview"><p className="eyebrow">01 / PROJECT OVERVIEW</p><h2>專案<span>概覽</span></h2><div className="case-card-grid"><article><h3>專案背景</h3><p>日日帳是個人記帳管理系統。隨著實際使用與功能調整，逐步遇到付款方式、信用卡帳單核對、表單錯誤處理及跨裝置資料同步等情境，需要將使用感受轉換成明確需求，再評估系統應如何回應。由於系統包含個人財務資料，實際網站不對外開放；本案例以去識別化的問題描述與處理過程呈現。</p></article><article><h3>迭代方式</h3><p>以實際操作發現問題，整理畫面與 DevTools 資訊，和 AI 討論需求、預期行為及可能修改方向，再透過操作測試確認結果。</p></article></div></section>
      <section className="case-section" id="modal"><p className="eyebrow">02 / FORM ERROR HANDLING</p><h2>Modal 錯誤處理與<span>輸入資料保留</span></h2><h3>問題情境</h3><p>實際新增支出時遇到儲存失敗，錯誤訊息顯示在 Modal 背後，使用者無法直接看到原因；同時，表單中已輸入的資料也消失，造成重新輸入的負擔。</p><h3>需求與處理方向</h3><p>我透過畫面截圖及 Chrome DevTools 的 Console、Elements 提供問題線索，與 AI 一起釐清錯誤呈現與表單狀態的問題。明確要求錯誤訊息應顯示在目前開啟的 Modal 內，並在儲存失敗時保留日期、金額、分類及付款方式等已輸入內容，讓使用者能修正後再次提交。</p><div className="case-highlight"><strong>驗證紀錄</strong><p>依當時的開發紀錄，修正版本已部署，並記錄 296 項自動化測試及手機操作測試通過；相關 Git commit 為 f330c9c。</p></div></section>
      <section className="case-section" id="billing"><p className="eyebrow">03 / CREDIT CARD BILL RECONCILIATION</p><h2>信用卡合併帳單與<span>帳款核對</span></h2><h3>問題情境</h3><p>兩張信用卡的個別帳單加總，與銀行 App 顯示的合併應繳金額不一致，出現帳款差額。當時推測可能與回饋折抵有關，但差額的實際原因尚未確認。</p><h3>需求釐清與方案決策</h3><p>需求不是把兩張卡合併成一筆帳務，而是在保留各卡獨立消費與帳款紀錄的前提下，增加合併帳單核對方式，讓記帳資料能與銀行實際應繳金額對照。討論後決定不自動修改原有信用卡負債，以避免系統自行更動原始帳務；必要時可重新輸入期初金額。</p><div className="case-highlight"><strong>目前狀態</strong><p>合併帳單核對介面已完成並部署。帳款差額的來源及回饋分配原因仍未查明，因此不將差額問題描述為已完全解決。</p></div></section>
      <section className="case-section" id="sync"><p className="eyebrow">04 / CROSS-DEVICE DATA SAFETY</p><h2>跨裝置資料同步與<span>資料覆寫風險</span></h2><h3>問題情境</h3><p>檢視不同裝置的資料時，發現本機與雲端資料筆數明顯不一致。若未先比對內容與版本就直接同步，可能造成較完整的本機資料被雲端舊資料覆寫。</p><h3>處理方式</h3><p>先採取唯讀方式比對本機與雲端資料，整理安全合併計畫，並將備份完整性、SHA-256 檢查、唯讀預覽及避免直接還原覆寫列為驗證重點。這個階段以確認資料差異與降低誤覆寫風險為主，不直接修改正式資料。</p><div className="case-highlight"><strong>測試結果與執行界線</strong><p>相關防護測試紀錄為 204/204 通過；但正式資料復原、合併與上傳並未執行。因此成果應描述為完成唯讀檢查、合併規劃與防護測試，不代表正式資料已完成同步或還原。</p></div></section>
      <section className="case-section" id="reflection"><p className="eyebrow">05 / COLLABORATION & REFLECTION</p><h2>協作方式與<span>反思</span></h2><p>這個專案的迭代過程，讓我練習把「使用起來不順」轉化成具體問題：描述發生情境、提供畫面與除錯資訊、說明預期結果，再逐步確認修改方向。AI 協助分析與產生修改方案，但需求是否符合實際使用情境，仍需要由我透過操作、比對資料與測試結果進行判斷。</p><p>我也逐漸意識到，功能完成不等於問題已經完全解決。當資料差異原因尚未釐清、部署狀態未確認，或正式資料操作尚未執行時，都應清楚區分已完成的工作、測試結果與仍待處理的事項。</p></section>
      <div className="case-back"><Link className="text-link" to="/projects">← 返回所有專案</Link></div>
    </article><aside className="case-toc"><p>本頁導覽</p>{sections.map(([id,label],i)=><a href={`#${id}`} key={id}><span>0{i+1}</span>{label}</a>)}</aside></div>
  </>

}


function CreativeWorks() {
  return <><PageIntro eyebrow="SELECTED WORK · CREATIVE" title={<>Design is another<br /><em>way to think.</em></>} subtitle="設計是我最初累積的專業，也持續影響我整理資訊、傳達想法與觀察使用者的方式。" /><section className="content-section section-wrap"><div className="creative-category-cards">{creativeCategories.map(category => <Link className="creative-category-card" to={`/creative-works/${category.id}`} key={category.id}><span>{category.number} / CATEGORY</span><h2>{category.title}</h2><p>{category.description}</p><b>Explore works ↗</b></Link>)}</div></section></>
}

function CreativeCategoryPage() {
  const categoryId = useLocation().pathname.split('/').pop()
  const category = creativeCategories.find(item => item.id === categoryId)
  const groups = creativeGroups.filter(group => group.category === categoryId)
  if (!category) return <PageIntro eyebrow="CREATIVE WORKS" title="Category not found." />
  return <><div className="case-breadcrumb section-wrap"><Link to="/creative-works">Creative Works</Link><span>/</span><span>{category.title}</span></div><PageIntro eyebrow={`${category.number} / CREATIVE CATEGORY`} title={category.title} subtitle={category.description} /><section className="content-section section-wrap"><div className="creative-group-grid">{groups.map((group, index) => { const preview = group.images.find(([, src]) => /\.(png|jpe?g|webp|gif)$/i.test(src))?.[1]; return <Link className="creative-group-card" to={`/creative-works/${category.id}/${group.id}`} key={group.id} data-no-lightbox>{<div className="creative-group-image">{preview ? <img src={preview.replace('/optimized/', '/thumbnails/')} alt="" loading="lazy" decoding="async"/> : <span>CREATIVE WORKS</span>}</div>}<div className="creative-group-copy"><span>{String(index + 1).padStart(2, '0')} / {String(group.images.length).padStart(2, '0')} ITEMS</span><h2>{group.title}</h2><p>{group.description}</p><b>View collection ↗</b></div></Link> })}</div></section><section className="content-section section-wrap case-back"><Link className="text-link" to="/creative-works">← 返回 Creative Works</Link></section></>
}

function CreativeGroupPage() {
  const pathParts = useLocation().pathname.split('/').filter(Boolean)
  const categoryId = pathParts[1]
  const groupId = pathParts[2]
  const category = creativeCategories.find(item => item.id === categoryId)
  const group = creativeGroups.find(item => item.id === groupId && item.category === categoryId)
  if (!category || !group) return <PageIntro eyebrow="CREATIVE WORKS" title="Work not found." />
  return <><div className="case-breadcrumb section-wrap"><Link to="/creative-works">Creative Works</Link><span>/</span><Link to={`/creative-works/${category.id}`}>{category.title}</Link><span>/</span><span>{group.title}</span></div><PageIntro eyebrow={`${category.number} / ${category.title}`} title={group.title} subtitle={group.description} /><section className="content-section section-wrap"><div className="creative-detail-heading"><span>COLLECTION · {String(group.images.length).padStart(2, '0')} ITEMS</span><p>點選圖片可放大檢視；文件或影片素材可另開原始檔。</p></div><div className="creative-detail-grid">{group.images.map(([title, src], index) => { const isImage = /\.(png|jpe?g|webp|gif)$/i.test(src); const isVideo = /\.(mp4|mov)$/i.test(src); return <figure className="creative-detail-item" key={`${src}-${index}`}>{isImage ? <img src={src} alt={title} loading="lazy" decoding="async"/> : <a className="creative-file-preview" href={src} target="_blank" rel="noreferrer"><span>{isVideo ? 'VIDEO' : 'DOCUMENT'}</span><strong>{title}</strong><small>開啟原始檔 ↗</small></a>}<figcaption>{title}</figcaption></figure> })}</div></section><section className="content-section section-wrap case-back"><Link className="text-link" to={`/creative-works/${category.id}`}>← 返回 {category.title}</Link></section></>
}

function Skills() {
  const groups = [
    {
      number: '01', title: 'Project Management', subtitle: '專案管理',
      skills: ['專案規劃', '任務拆解', '時程管理', '進度追蹤', '團隊協調', '專案範圍管理'],
      methods: ['Task Breakdown', 'Kanban', 'Gantt Chart', 'Meeting Notes', 'Mock Data 平行開發'],
      tools: ['Notion', 'Trello', 'GitHub', 'Figma', 'Google Sheets', 'Miro'],
    },
    {
      number: '02', title: 'Analysis & Problem Solving', subtitle: '分析與問題解決',
      skills: ['需求釐清', '資訊整理', '邏輯分析', '問題拆解', '問題排查', '需求文件整理'],
      methods: ['User Stories', 'Flowchart', 'Wireframe', 'Data Specification', 'Problem Analysis'],
      tools: ['Notion', 'Figma', 'Miro', 'Google Sheets', 'Browser DevTools'],
    },
    {
      number: '03', title: 'Communication & Collaboration', subtitle: '溝通與團隊協作',
      skills: ['跨團隊溝通', '意見整合', '共識建立', '工作分配', '團隊協作', '問題協調'],
      methods: ['Meeting Facilitation', 'Task Assignment', 'Progress Discussion', 'Cross-functional Coordination', 'PR Review & Feedback'],
      tools: ['Notion', 'Discord', 'Slack', 'Microsoft Teams', 'GitHub', 'LINE', 'Email'],
    },
    {
      number: '04', title: 'Quality Assurance', subtitle: '品質管理與驗證',
      skills: ['功能測試', '問題追蹤', '修正驗證', '成果驗收'],
      methods: ['Functional Testing', 'Issue Resolution', 'Retesting', 'Acceptance Verification'],
      tools: ['GitHub', 'Browser DevTools', 'Notion'],
    },
    {
      number: '05', title: 'Design, Marketing & Technology', subtitle: '設計、行銷與技術',
      subgroups: [
        { title: 'Design｜設計', skills: ['平面與視覺設計', '版面編排', '社群視覺設計', '品牌識別與延伸應用', '插畫與圖像創作'], tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Adobe InDesign', 'Adobe Premiere Pro', 'Figma', 'Procreate'] },
        { title: 'Marketing｜行銷', skills: ['行銷企劃', '內容企劃', '社群經營', '文案撰寫', '數位行銷', '受眾分析', '行銷成效追蹤與優化'], tools: ['Meta Business Suite', 'Facebook', 'Instagram', 'LINE Official Account', 'Google Sheets', 'Notion'] },
        { title: 'Technology｜技術', skills: ['HTML / CSS', 'JavaScript', 'React', 'Responsive Web Design', 'API Integration', 'Git Version Control', 'Component-based Development'], tools: ['Visual Studio Code', 'Vite', 'Bootstrap', 'SCSS / Sass', 'React Hook Form', 'Axios', 'React Router', 'json-server', 'json-server-auth', 'Git', 'GitHub', 'Supabase', 'Render', 'Vercel'], resources: ['Google Fonts', 'Material Icons'] },
      ],
    },
    {
      number: '06', title: 'AI Collaboration', subtitle: 'AI 協作應用',
      skills: ['需求描述', '需求釐清', '任務拆解', 'AI 輔助開發', '問題排查', '資訊交叉驗證', '結果驗證'],
      methods: ['Prompt Design', 'Iterative Refinement', 'AI-assisted Coding', 'Cross-verification', 'Code Review', 'Testing & Validation'],
      tools: ['ChatGPT', 'Codex', 'Claude', 'Google Search'],
    },
  ]
  const renderTags = (items) => <div className="tag-list">{items.map(item => <span key={item}>{item}</span>)}</div>
  return <><PageIntro eyebrow="CAPABILITIES · SKILLS" title={<>Skills &<br /><em>toolbox.</em></>} subtitle="整合專案管理、需求分析、團隊協作與跨領域專業經驗，展現實務工作中累積的能力、方法與工具。" /><section className="content-section section-wrap skills-page"><div className="skills-detail">{groups.map(group => <article className="skill-category" key={group.number}>
    <div className="skill-category-heading"><span>{group.number}</span><div><h2>{group.title}</h2><p>{group.subtitle}</p></div></div>
    {group.subgroups ? <div className="skill-subgroups">{group.subgroups.map(subgroup => <section className="skill-subgroup" key={subgroup.title}><h3>{subgroup.title}</h3><div className="skill-detail-row"><h4>Skills</h4>{renderTags(subgroup.skills)}</div><div className="skill-detail-row"><h4>Tools</h4>{renderTags(subgroup.tools)}</div>{subgroup.resources && <div className="skill-detail-row"><h4>UI Resources</h4>{renderTags(subgroup.resources)}</div>}</section>)}</div> : <div className="skill-category-content"><div className="skill-detail-row"><h4>Core Skills</h4>{renderTags(group.skills)}</div><div className="skill-detail-row"><h4>Methods</h4>{renderTags(group.methods)}</div><div className="skill-detail-row"><h4>Tools</h4>{renderTags(group.tools)}</div></div>}
  </article>)}</div><p className="section-note">技能與工具依實際接觸及使用經驗整理；不同項目的熟悉程度與實務深度可能有所不同。</p></section></>
}

function ContactStrip() {
  return <section className="contact section-wrap"><p className="eyebrow">LET'S CONNECT</p><h2>Have a project<br />in <em>mind?</em></h2><p>如果你對我的經歷或作品有興趣，歡迎與我聯繫，期待進一步交流。</p><Link className="button button-light" to="/contact">Get in touch ↗</Link></section>
}

function Contact() {
  return <><PageIntro eyebrow="CONTACT · GET IN TOUCH" title={<>Let's start a<br /><em>conversation.</em></>} subtitle="如果你對我的經歷或作品有興趣，歡迎透過 Email 與我聯繫，也可以前往 GitHub 查看專案與程式作品。" /><section className="content-section section-wrap contact-links"><p className="eyebrow">GET IN TOUCH</p><div className="contact-link-grid"><a href="mailto:tiffany871205@gmail.com" className="contact-link-card"><span className="contact-link-label">EMAIL</span><strong>tiffany871205@gmail.com</strong><span>工作機會、專案交流與其他聯繫 ↗</span></a><a href="https://github.com/tiffany871205" target="_blank" rel="noreferrer" className="contact-link-card"><span className="contact-link-label">GITHUB</span><strong>GitHub</strong><span>查看程式作品與專案紀錄 ↗</span></a></div><p className="section-note">目前以 Email 作為主要聯絡方式，GitHub 則提供技術作品與專案成果參考。</p></section></>
}

function AppLayout() {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'light')
  const [previewImage, setPreviewImage] = useState(null)
  const location = useLocation()
  const navigationType = useNavigationType()
  const scrollPositions = useRef({})
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('portfolio-theme', theme) }, [theme])
  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    return () => { window.history.scrollRestoration = previousRestoration }
  }, [])
  useEffect(() => {
    const saveCurrentPosition = () => {
      scrollPositions.current[location.key] = window.scrollY
    }
    window.addEventListener('scroll', saveCurrentPosition, { passive: true })
    return () => window.removeEventListener('scroll', saveCurrentPosition)
  }, [location.key])
  useLayoutEffect(() => {
    const currentKey = location.key
    const toCreativeWorks = location.pathname.startsWith('/creative-works')

    if (toCreativeWorks && navigationType === 'POP') {
      const savedPosition = scrollPositions.current[currentKey] ?? 0
      requestAnimationFrame(() => {
        window.scrollTo({ top: savedPosition, left: 0, behavior: 'instant' })
        requestAnimationFrame(() => window.scrollTo({ top: savedPosition, left: 0, behavior: 'instant' }))
      })
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }
  }, [location.key, location.pathname, navigationType])
  useEffect(() => {
    const handleImageClick = (event) => {
      const image = event.target.closest?.('.site-shell main img')
      if (!image || image.closest('[data-no-lightbox]')) return
      event.preventDefault()
      event.stopPropagation()
      setPreviewImage({ src: image.dataset.fullSrc || image.currentSrc || image.src, alt: image.alt || '圖片預覽' })
    }
    document.addEventListener('click', handleImageClick, true)
    return () => document.removeEventListener('click', handleImageClick, true)
  }, [])
  useEffect(() => {
    if (!previewImage) return undefined
    const handleKeyDown = (event) => { if (event.key === 'Escape') setPreviewImage(null) }
    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', handleKeyDown); document.body.style.overflow = '' }
  }, [previewImage])
  return <div className="site-shell"><Header theme={theme} onToggle={() => setTheme(theme === 'light' ? 'dark' : 'light')} /><main><Routes>

    <Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/projects" element={<Projects />} /><Route path="/projects/chinese-marketing" element={<ChineseMarketingCaseStudy />} /><Route path="/projects/marketing-execution" element={<MarketingExecutionCaseStudy />} /><Route path="/projects/cat-review" element={<CatReviewCaseStudy />} /><Route path="/projects/expense-tracker" element={<ExpenseTrackerCaseStudy />} /><Route path="/projects/italy-travel" element={<ItalyTravelCaseStudy />} />

    <Route path="/creative-works" element={<CreativeWorks />} /><Route path="/creative-works/:categoryId" element={<CreativeCategoryPage />} /><Route path="/creative-works/:categoryId/:groupId" element={<CreativeGroupPage />} /><Route path="/skills" element={<Skills />} /><Route path="/contact" element={<Contact />} />
    <Route path="*" element={<Home />} />
  </Routes></main><Footer /><BackToTopButton />{previewImage && <div className="image-preview-modal" role="presentation" onClick={() => setPreviewImage(null)}><div className="image-preview-dialog" role="dialog" aria-modal="true" aria-label="圖片放大預覽" onClick={(event) => event.stopPropagation()}><button className="image-preview-close" type="button" onClick={() => setPreviewImage(null)} aria-label="關閉圖片預覽">×</button><img src={previewImage.src} alt={previewImage.alt} /></div></div>}</div>
}

function App() { return <BrowserRouter basename={import.meta.env.BASE_URL}><AppLayout /></BrowserRouter> }

export default App
