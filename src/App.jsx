import { useEffect, useState } from 'react'
import { BrowserRouter, NavLink, Route, Routes, Link } from 'react-router-dom'
import './App.css'

const navigation = [
  ['Home', '/'], ['About Me', '/about'], ['Projects', '/projects'],
  ['Creative Works', '/creative-works'], ['Skills', '/skills'], ['Contact', '/contact'],
]

function Header({ theme, onToggle }) {
  return <header className="site-header">
    <Link className="wordmark" to="/" aria-label="回到首頁">T<span>.</span></Link>
    <nav aria-label="主要導覽">{navigation.map(([label, path]) => <NavLink end={path === '/'} key={path} to={path}>{label}</NavLink>)}</nav>
    <button className="theme-toggle" onClick={onToggle} aria-label="切換深淺色模式">{theme === 'light' ? '☾' : '☀'}</button>
  </header>
}

function Footer() {
  return <footer><span>© 2026 TIFFANY</span><span>BUILT WITH CURIOSITY & CARE</span><Link to="/">BACK TO TOP ↑</Link></footer>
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
        <p className="hero-copy">你好，我是 Tiffany。具備設計、行銷與技術背景，專注於需求理解、專案規劃、團隊協作與成果驗證。</p>
        <div className="hero-actions"><Link className="button button-dark" to="/projects">Explore Projects <span>↗</span></Link><Link className="text-link" to="/about">More about me</Link></div>
      </div><div className="hero-aside"><div className="portrait-placeholder"><span>YOUR<br />PHOTO</span><small>Replace with a personal portrait</small></div><p className="aside-note">SOFTWARE PROJECT MANAGEMENT<br />DESIGN · MARKETING · TECHNOLOGY</p></div></div>
      <div className="hero-bottom"><span>BASED IN TAIWAN</span><span>SCROLL TO EXPLORE ↓</span></div>
    </section>
    <section className="intro section-wrap"><p className="eyebrow">01 / ABOUT ME</p><div className="split-heading"><h2>Curiosity brought<br />me <em>here.</em></h2><p>從圖文傳播與設計出發，走過行銷企劃與前端開發的學習歷程，逐步找到自己希望在軟體專案中發揮的價值。</p></div><Link className="text-link" to="/about">Discover my story ↗</Link></section>
    <section className="projects section-wrap"><div className="section-heading"><div><p className="eyebrow">02 / SELECTED WORK</p><h2>Selected <em>projects.</em></h2></div><p>從需求釐清到執行驗證，記錄不同類型的專案實踐。</p></div><div className="project-grid">
      <ProjectCard to="/projects#cat" art="cat-art" title="喵皇御膳房" desc="Team Project · Product Planning & Frontend" artText={<>CAT<br />REVIEW</>} featured />
      <ProjectCard to="/projects#ledger" art="ledger-art" title="日日帳" desc="Personal Project · Product Improvement" artText={<>日日帳<br /><small>EXPENSE TRACKER</small></>} />
      <ProjectCard to="/projects#campaign" art="campaign-art" title="華語學習社團行銷計畫" desc="Marketing Planning · Content Strategy" artText={<>CONTENT<br />& CAMPAIGN</>} />
    </div><div className="home-more"><Link className="text-link" to="/projects">View all projects ↗</Link></div></section>
    <section className="about-details section-wrap"><p className="eyebrow">03 / HOW I WORK</p><h2>Make things clear.<br /><em>Move things forward.</em></h2><Principles /></section>
    <section className="more-pages section-wrap"><Link className="mini-panel" to="/creative-works"><p className="eyebrow">04 / CREATIVE WORKS</p><h2>Design is another<br /><em>way to think.</em></h2><p>精選平面設計、社群視覺與其他創作。</p></Link><Link className="mini-panel" to="/skills"><p className="eyebrow">05 / SKILLS</p><h2>Skills &<br /><em>toolbox.</em></h2><p>專案管理、需求分析、協作溝通、設計與技術工具。</p></Link></section>
    <ContactStrip />
  </>
}

function ProjectCard({ to, art, title, desc, artText, featured }) {
  return <Link className={`project-card ${featured ? 'project-feature' : ''}`} to={to}><div className={`project-art ${art}`}><span>{artText}</span></div><div className="project-meta"><div><h3>{title}</h3><p>{desc}</p></div><span>↗</span></div></Link>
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

function About() {
  const jobs = [
    ['南山人壽', '業務代表', '2020.10 – 2022.03', '主動學習金融與保險知識，透過與不同對象溝通了解需求，練習建立關係與資訊轉譯。', '需求傾聽', '客戶溝通', '自主學習'],
    ['樂眾科技', '平面設計／美編', '2022.05 – 2023.07', '負責平面設計與視覺素材製作，並在工程師指導下接觸 Git、開發規範及 UI/UX 討論。', '平面設計', '視覺溝通', '技術學習'],
    ['齡活有限公司附設新北市私立齡活居家長照機構', '平面設計／美編、社群社團督導', '2024.02 – 2024.07', '參與移工數位學習計畫與華語學習社團行銷規劃，協調四國編輯團隊、安排培訓並協助對接影音團隊。', '行銷企劃', '社群內容', '團隊協調'],
    ['十三洋行有限公司', '行銷企劃', '2024.09 – 2025.04', '擔任客戶與內部執行團隊的溝通窗口，負責需求確認、資訊整合及多項專案時程追蹤；每月定期與客戶召開成效檢討會議，彙整當月執行成果與數據、分析成效並提出優化建議，再與客戶討論及確認下個月的行銷策略與執行規劃。', '客戶溝通', '專案時程管理', '成效分析', '策略規劃'],
    ['喬昱科技', '資安專案經理', '2026.09 – 2026.11', '參與 Bitsight、Cyble 產品研究及 SPM、CM 服務內容整理，協助 POC 測試規劃、標案資料與專案文件準備。', '資安產品研究', 'POC 規劃', '專案文件'],
  ]
  return <><PageIntro eyebrow="ABOUT ME · MY STORY" title={<>從跨領域探索，<br /><em>找到想發揮的價值。</em></>} subtitle="一路從設計、行銷走向技術與專案管理，持續理解自己適合的工作方式。" />
    <section className="content-section section-wrap"><p className="eyebrow">01 / MY STORY</p><h2>勇於嘗試，<em>持續找到方向。</em></h2><div className="story-copy"><p>我的職涯從圖文傳播與設計背景開始。一路走來，我曾接觸保險業務、平面設計、行銷企劃與前端開發等不同領域。每一次的選擇，除了累積新的專業經驗，也讓我逐漸認識自己的特質、興趣，以及希望在工作中發揮的價值。</p><p>第一份正式工作，我選擇投入保險業務。除了希望了解金融與保險相關知識，也想透過需要主動與人接觸的工作挑戰自己。過去的我比較內向，甚至連自己點餐都會感到不自在；在這段經歷中，我開始主動聯繫朋友、參加陌生聚會，也逐漸學會與不同的人交流。我了解到，自己或許依然內向，但內向並不代表做不到。</p><p>後來，我回到設計領域，逐漸接觸行銷企劃與專案執行。從視覺設計、社群內容到行銷計畫，我開始參與需求確認、資訊整理、工作分配與時程安排，也發現自己感興趣的不只是完成交辦事項，更包括理解需求、改善流程，以及整合不同人的想法與專長。</p><p>因為對程式邏輯與技術產生興趣，我開始投入前端開發學習，並透過團隊專案實際參與軟體開發流程。比起專注於單一功能的程式實作，我更在意整個專案是否有明確方向、工作流程是否合理，以及團隊遇到問題時能否找到合適的解決方式。</p><p>後續接觸科技與資安產品相關工作，讓我進一步認識企業軟體產品、POC 測試規劃及專案執行流程，也更加確認自己希望在軟體領域中發展的方向。我希望結合設計、行銷與技術經驗，投入軟體專案管理，協助不同角色發揮所長，讓專案兼顧效率與品質。</p></div></section>
    <section className="content-section timeline-section"><div className="section-wrap"><p className="eyebrow">02 / CAREER JOURNEY</p><h2>Career <em>journey.</em></h2><div className="timeline">{jobs.map(([company, role, date, desc, ...tags]) => <article className="timeline-item" key={company}><div className="timeline-date">{date}</div><div><h3>{company}</h3><p className="job-role">{role}</p><p>{desc}</p><div className="tag-list">{tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></article>)}</div></div></section>
    <section className="content-section section-wrap"><p className="eyebrow">03 / WORKING PHILOSOPHY</p><h2>讓事情有條理地推進，<br /><em>讓團隊發揮所長。</em></h2><p className="section-lead">我重視工作的效率與執行品質。面對任務時，習慣先理解目標與問題，再整理資訊、規劃執行方式，並透過團隊討論整合不同觀點。</p><Principles /></section>
    <section className="content-section section-wrap"><p className="eyebrow">04 / LEADERSHIP & ACTIVITIES</p><h2>Leadership & <em>activities.</em></h2><div className="info-grid"><article><h3>高中吉他社｜教學</h3><p>每週兩次教學弟妹，自製教學本，參與社務討論、團練與表演活動。</p></article><article><h3>大學吉他社｜家長股、美宣股長</h3><p>照顧學弟妹、整理分享資料，並負責社群視覺、主視覺、海報、Logo、社服與簡報設計。</p></article><article><h3>國際青年服務隊｜活動股、美宣股長</h3><p>協助境外學生交流活動，規劃活動流程、分派設計任務、協調幹部，並開設設計與軟體課程。</p></article></div></section>
    <section className="content-section timeline-section"><div className="section-wrap"><p className="eyebrow">05 / BEYOND WORK</p><h2>Beyond <em>work.</em></h2><div className="info-grid"><article><h3>Music</h3><p>喜歡唱歌與音樂帶來的情緒表達，也持續練習吉他。</p></article><article><h3>Gaming, Anime & Puzzles</h3><p>享受合作遊戲、解謎與動漫，也喜歡拼圖和密室逃脫。</p></article><article><h3>Psychology</h3><p>透過書籍與影片接觸心理、情緒與人際互動相關主題。</p></article><article><h3>Animals & Volunteering</h3><p>固定參與動物志工約一年，協助中途之家照顧貓咪、送養活動與流浪貓救援。</p></article></div></div></section>
    <section className="content-section section-wrap"><p className="eyebrow">06 / THINGS I WANT TO EXPLORE</p><h2>Still curious, <em>still exploring.</em></h2><div className="info-grid"><article><h3>Entrepreneurship</h3><p>持續投入創業相關規劃與實踐，逐步將想法轉化為成果。</p></article><article><h3>Content Creation</h3><p>希望創作並經營自己的圖文帳號，透過文字與視覺分享想法。</p></article><article><h3>Music Performance</h3><p>期待未來能組樂團、街頭表演或嘗試駐唱。</p></article></div></section></>
}

function Projects() {
  return <><PageIntro eyebrow="SELECTED WORK · PROJECTS" title={<>Projects &<br /><em>experiments.</em></>} subtitle="從軟體產品、個人產品迭代到行銷企劃與自主規劃，呈現不同情境下的問題分析與執行經驗。" />
    <section className="content-section section-wrap project-detail" id="cat"><p className="eyebrow">01 / TEAM PROJECT · 2026.01 — 2026.03</p><h2>喵皇<em>御膳房</em></h2><p className="section-lead">寵物食品探索與知識分享平台｜4 人團隊｜Team Leader / Frontend Developer</p><div className="detail-columns"><div><h3>專案概述</h3><p>以寵物食品資訊探索為核心，整合食品分類、食品詳細資訊、知識文章、使用者投稿與會員功能。</p><h3>我的角色與工作</h3><ul><li>發想專案主題並進行競品研究，整理 User Stories、Flowchart 與會議紀錄。</li><li>拆解任務、安排時程、追蹤進度，協調四人團隊並與教練溝通。</li><li>提出 Mock Data 平行開發方式與資料規格，降低 API 尚未完成造成的等待。</li><li>負責首頁、Header、Footer、RWD、Routing 與會員中心部分功能。</li><li>執行 PR Review 與功能測試，協助團隊確認交付品質。</li></ul></div><div className="detail-aside"><h3>Development</h3><p>React · Vite · Bootstrap 5 · SCSS · Axios · React Hook Form · React Router · json-server</p><h3>Project Management</h3><p>Notion · GitHub · Figma · Discord</p><a className="text-link" href="https://catreview-frontend.onrender.com/" target="_blank" rel="noreferrer">Visit project ↗</a></div></div></section>
    <section className="content-section timeline-section" id="ledger"><div className="section-wrap"><p className="eyebrow">02 / PERSONAL PROJECT</p><h2>日日帳 <em>Expense Tracker.</em></h2><p className="section-lead">個人記帳管理系統｜以實際使用情境持續發現問題、釐清需求並與 AI 協作迭代。</p><div className="info-grid"><article><h3>需求釐清</h3><p>從日常記帳流程出發，逐步整理付款方式、信用卡帳單、儲值卡與多對象支出等需求。</p></article><article><h3>問題分析</h3><p>實際操作發現表單儲存失敗時，錯誤訊息顯示在 Modal 背後，且已輸入資料消失。</p></article><article><h3>測試驗收</h3><p>蒐集 Console、Elements 與畫面資訊，明確描述預期行為，協作修正後再實際測試。</p></article></div></div></section>
    <section className="content-section section-wrap marketing-project" id="campaign"><p className="eyebrow">03 / MARKETING PLANNING & EXECUTION</p><h2>華語學習社團<em>行銷計畫</em></h2><p className="section-lead">勞動部移工數位學習計畫｜依標案需求規劃社群行銷內容與執行項目，涵蓋月度內容規劃、社群功能設定及專欄文章企劃。</p><div className="marketing-overview"><article><h3>月規劃呈現</h3><p>依據當月成效與客戶目標，規劃下個月的內容主題、活動與廣告方向，並於會議中與客戶討論確認。</p><div className="marketing-image-placeholder">月規劃原始截圖｜單張放大呈現</div></article><article><h3>社群平台功能設定</h3><p>規劃並設定社群平台互動功能，協助品牌提升訊息觸及與使用者互動效率。</p><div className="marketing-image-pair"><div className="marketing-image-placeholder">功能設定截圖 01</div><div className="marketing-image-placeholder">功能設定截圖 02｜客戶名稱與識別資訊遮蔽</div></div></article></div><article className="marketing-column"><div><p className="eyebrow">CONTENT PLANNING</p><h3>專欄文章｜鞋墊比一比</h3><p>企劃並撰寫生活知識型專欄，透過資訊整理與比較，將產品差異轉化為容易理解的內容，協助讀者掌握選購重點。</p></div><div className="marketing-image-placeholder article-placeholder">「鞋墊比一比」文章截圖｜單張呈現</div></article><div className="info-grid"><article><h3>內容企劃</h3><p>單篇貼文文案、每月行銷計畫、專欄文章與圖片內容。</p></article><article><h3>社群工具</h3><p>LINE 圖文選單與關鍵字、Facebook Messenger 自動回覆。</p></article><article><h3>協作方式</h3><p>整體規劃由個人、主管及客戶共同討論完成；實際執行項目由我負責。</p></article></div></section>
    <section className="content-section timeline-section"><div className="section-wrap"><p className="eyebrow">04 / PERSONAL PROJECT</p><h2>Italy Travel <em>Planning.</em></h2><p className="section-lead">獨立規劃羅馬、佛羅倫斯、比薩與梵蒂岡行程，整合跨城市交通、景點預約、住宿、每日安排、票券與預算。</p></div></section></>
}


function MarketingExecution() {
  return <><PageIntro eyebrow="PROJECT · MARKETING EXECUTION" title={<>華語學習社團<br /><em>行銷企劃與執行。</em></>} subtitle="勞動部移工數位學習計畫｜從月度內容規劃、社群功能設定到專欄文章企劃，呈現行銷專案的規劃與執行經驗。" />
    <section className="content-section section-wrap marketing-project" id="campaign"><p className="eyebrow">01 / PLANNING & EXECUTION</p><h2>行銷規劃與<em>執行成果</em></h2><p className="section-lead">依據專案目標與受眾需求，規劃社群內容、互動功能及知識型文章，並與客戶定期檢視成效、討論後續方向。</p>
      <div className="marketing-overview"><article><h3>月規劃呈現</h3><p>彙整當月執行成果，依據成效與客戶需求提出下個月內容主題、活動及廣告方向，於定期會議中討論確認。</p><div className="marketing-image-placeholder">月規劃原始截圖待置入｜單張放大呈現</div></article>
      <article><h3>社群平台功能設定</h3><p>規劃社群平台互動功能與訊息回覆設定，協助品牌維持社群溝通及使用者互動。</p><div className="marketing-image-pair"><div className="marketing-image-placeholder">功能設定截圖 01 待置入</div><div className="marketing-image-placeholder">功能設定截圖 02 待置入｜客戶識別資訊需遮蔽</div></div></article></div>
      <article className="marketing-column"><div><p className="eyebrow">CONTENT PLANNING</p><h3>專欄文章｜鞋墊比一比</h3><p>透過資料蒐集、產品資訊整理與比較，將較複雜的差異轉化為易於理解的內容，協助讀者掌握選購重點。</p></div><div className="marketing-image-placeholder article-placeholder">「鞋墊比一比」原始文章截圖待置入｜單張呈現</div></article>
      <div className="info-grid"><article><h3>內容企劃</h3><p>社群貼文文案、每月行銷計畫、專欄文章與圖片需求規劃。</p></article><article><h3>社群工具</h3><p>LINE 官方帳號圖文選單與關鍵字設定、Facebook Messenger 自動回覆。</p></article><article><h3>客戶溝通與成效檢討</h3><p>每月與客戶檢視執行成果及數據，提出優化建議，討論並確認下個月執行方向。</p></article></div>
    </section></>
}

function CreativeWorks() {
  return <><PageIntro eyebrow="SELECTED WORK · CREATIVE" title={<>Design is another<br /><em>way to think.</em></>} subtitle="設計是我最初累積的專業，也持續影響我整理資訊、傳達想法與觀察使用者的方式。" /><section className="content-section section-wrap"><div className="info-grid"><article><h3>Graphic Design</h3><p>平面視覺、品牌延伸、海報與活動宣傳素材。</p></article><article><h3>Social Media</h3><p>社群貼文、圖文內容、數位宣傳素材。</p></article><article><h3>Illustration & Personal Works</h3><p>插畫、貼圖與個人創作。</p></article><article><h3>Other Explorations</h3><p>攝影、3D、印刷與服裝排版等不同形式的嘗試。</p></article></div><p className="section-note">作品集將以精選案例呈現，待整理原始作品與可公開素材後再補上實際圖片。</p></section></>
}

function Skills() {
  const groups = [
    ['Project Management', '專案規劃', '任務拆解', '時程管理', '進度追蹤', '團隊協作', 'POC 規劃'],
    ['Analysis & Communication', '需求釐清', '資訊整理', '問題分析', '跨角色溝通', '文件撰寫', '成果驗證'],
    ['Technology', 'React', 'Vite', 'JavaScript', 'HTML / CSS', 'SCSS', 'Git / GitHub', 'REST API'],
    ['Design & Marketing', 'Figma', 'Photoshop', 'Illustrator', '社群企劃', '文案規劃', '視覺設計'],
  ]
  return <><PageIntro eyebrow="CAPABILITIES · SKILLS" title={<>Skills &<br /><em>toolbox.</em></>} subtitle="結合專案管理、設計、行銷與技術經驗，依照專案需求整合不同工具與工作方法。" /><section className="content-section section-wrap"><div className="skill-groups">{groups.map(([title, ...tags]) => <article key={title}><h2>{title}</h2><div className="tag-list">{tags.map(tag => <span key={tag}>{tag}</span>)}</div></article>)}</div><p className="section-note">技能項目依實際接觸與使用經驗整理，並非代表每項皆具備相同熟練程度。</p></section></>
}

function ContactStrip() {
  return <section className="contact section-wrap"><p className="eyebrow">LET'S CONNECT</p><h2>Have a project<br />in <em>mind?</em></h2><p>歡迎與我聯繫，交流專案與合作機會。</p><a className="button button-light" href="mailto:hello@example.com">Get in touch ↗</a></section>
}

function Contact() {
  return <><PageIntro eyebrow="CONTACT · GET IN TOUCH" title={<>Let's start a<br /><em>conversation.</em></>} subtitle="如果你對我的經歷或作品有興趣，歡迎與我聯繫。" /><ContactStrip /><section className="content-section section-wrap contact-links"><p className="eyebrow">FIND ME ONLINE</p><a href="mailto:hello@example.com">Email ↗</a><p className="section-note">正式公開前，請將此處替換為實際聯絡信箱、GitHub 與 LinkedIn 連結。</p></section></>
}

function AppLayout() {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'light')
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('portfolio-theme', theme) }, [theme])
  return <div className="site-shell"><Header theme={theme} onToggle={() => setTheme(theme === 'light' ? 'dark' : 'light')} /><main><Routes>
    <Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/projects" element={<Projects />} /><Route path="/projects/marketing-execution" element={<MarketingExecution />} />
    <Route path="/creative-works" element={<CreativeWorks />} /><Route path="/skills" element={<Skills />} /><Route path="/contact" element={<Contact />} />
    <Route path="*" element={<Home />} />
  </Routes></main><Footer /></div>
}

function App() { return <BrowserRouter><AppLayout /></BrowserRouter> }

export default App
