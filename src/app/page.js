"use client";

import React, { useState, useEffect, useRef } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

// Mock Menu Data
const MENU_ITEMS = [
  {
    id: "ceremonial",
    category: "rituals",
    name: "Tradiční Obřadní Matcha",
    price: "125 Kč",
    desc: "Nejvyšší obřadní třída matcha čaje z Uji. Podávaná tradičně šlehaná bambusovým chasenem v chawan misce s horkou vodou (75 °C).",
    tagline: "Esence zenového rituálu",
    image: "/matcha-ceremonial.png",
    origin: "Uji, Kyoto",
    grade: "Ceremonial Grade AAA",
    sensory: "Sytá umami, sametová textura, jemný oříškový závěr bez hořkosti",
  },
  {
    id: "lavender",
    category: "iced",
    name: "Iced Lavender Matcha Latte",
    price: "145 Kč",
    desc: "Vrstvený ledový speciál s domácím sirupem z bio levandule lékařské, krémovým ovesným mlékem a špičkovou matchou na ledu.",
    tagline: "Bylinkové uklidnění v ledu",
    image: "/iced-lavender-matcha.png",
    origin: "Uji, Kyoto & Provence",
    grade: "Ceremonial / Premium",
    sensory: "Jemné květinové tóny levandule harmonizující se zemitostí matcha čaje",
  },
  {
    id: "latte-classic",
    category: "rituals",
    name: "Komorebi Matcha Latte",
    price: "135 Kč",
    desc: "Naše podpisové matcha latte zjemněné našlehaným ovesným mlékem Barista a kapkou organického javorového sirupu.",
    tagline: "Každodenní harmonické povzbuzení",
    image: "/matcha-ceremonial.png",
    origin: "Uji, Kyoto",
    grade: "Premium Culinary / Ceremonial",
    sensory: "Dokonale vyvážená sladkost ovesného mléka doprovázející svěží zelený čaj",
  },
  {
    id: "strawberry",
    category: "iced",
    name: "Jahodová Matcha s Cold Foam",
    price: "149 Kč",
    desc: "Osvěžující nápoj s pyré z čerstvých zahradních jahod, ledovým kokosovým mlékem a sametovou čepičkou matcha studené pěny.",
    tagline: "Ovocné letní pokušení",
    image: "/iced-lavender-matcha.png",
    origin: "Uji, Kyoto",
    grade: "Premium Grade",
    sensory: "Sladko-kyselá chuť zralých jahod s lehkou kokosovou krémovostí a svěžím matcha dozvukem",
  },
  {
    id: "crepe-cake",
    category: "desserts",
    name: "Matcha Mille Crepe Cake",
    price: "115 Kč",
    desc: "Dvacet vrstev ručně dělaných tenkých palačinek promazaných lehkým matcha šlehačkovým krémem a posypaných čistou matchou.",
    tagline: "Rozplývající se nebe na jazyku",
    image: "/matcha-cake.png",
    origin: "Domácí cukrářská výroba",
    grade: "Premium Matcha Powder",
    sensory: "Jemná, vzdušná textura s vyváženým kontrastem sladkého krému a hořkosti čaje",
  },
  {
    id: "matcha-cookie",
    category: "desserts",
    name: "Matcha & Bílá Čokoláda Cookie",
    price: "65 Kč",
    desc: "Měkká a vláčná sušenka s matchou a kousky prémiové belgické bílé čokolády, pečená každé ráno čerstvá.",
    tagline: "Rychlé potěšení k šálku",
    image: "/matcha-cake.png",
    origin: "Domácí cukrářská výroba",
    grade: "Premium Grade",
    sensory: "Měkký střed, křupavé okraje, intenzivní sladkost bílé čokolády vyvážená hořkostí čaje",
  }
];

// Quiz Questions
const QUIZ_QUESTIONS = [
  {
    question: "Jaký profil chuti vás nejvíce vystihuje?",
    options: [
      { id: "A1", title: "Krémová a nasládlá", desc: "Máte rádi zjemnění mlékem a lehkou přirozenou sladkost." },
      { id: "A2", title: "Tradiční a intenzivní", desc: "Hledáte čistou, hlubokou umami chuť bez příkras." },
      { id: "A3", title: "Květinová a bylinková", desc: "Láká vás harmonické spojení čaje s uklidňujícími bylinami." },
      { id: "A4", title: "Ovocná a hravá", desc: "Baví vás vrstvení chutí, ovocné tóny a osvěžující kombinace." }
    ]
  },
  {
    question: "Jakou teplotu nápoje preferujete?",
    options: [
      { id: "B1", title: "Horký rituál", desc: "Zahřátí, pohoda a rituální příprava pro klidné chvíle." },
      { id: "B2", title: "Ledové osvěžení", desc: "Energický náboj, spousta ledu a čistá letní svěžest." }
    ]
  },
  {
    question: "Jaký je váš hlavní záměr pro dnešní šálek?",
    options: [
      { id: "C1", title: "Uklidnění a zen", desc: "Chcete se zastavit, zhluboka se nadechnout a relaxovat." },
      { id: "C2", title: "Soustředění a energie", desc: "Hledáte stabilní energii L-theaninu bez nervózního třesu." }
    ]
  }
];

export default function Home() {
  // Navigation & Scroll Animations
  useEffect(() => {
    // Reveal animation observer
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1,
    };

    const handleReveal = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    };

    const observer = new IntersectionObserver(handleReveal, observerOptions);
    const revealElements = document.querySelectorAll(".reveal-on-scroll");
    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // --- MENU COMPONENT LOGIC ---
  const [menuFilter, setMenuFilter] = useState("all");
  const [selectedMenuItem, setSelectedMenuItem] = useState(null);

  const filteredMenuItems = menuFilter === "all" 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === menuFilter);

  // --- QUIZ COMPONENT LOGIC ---
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState([]);
  const [quizResult, setQuizResult] = useState(null);

  const handleQuizOption = (optionId) => {
    const updatedAnswers = [...quizAnswers];
    updatedAnswers[quizStep] = optionId;
    setQuizAnswers(updatedAnswers);

    if (quizStep < QUIZ_QUESTIONS.length - 1) {
      setTimeout(() => setQuizStep(quizStep + 1), 300);
    } else {
      // Calculate Result Recommendation
      setTimeout(() => {
        calculateQuizResult(updatedAnswers);
      }, 500);
    }
  };

  const calculateQuizResult = (answers) => {
    const profile = answers[0]; // A1, A2, A3, A4
    const temp = answers[1];    // B1, B2
    const goal = answers[2];    // C1, C2

    let resultItem = null;

    if (profile === "A2" && temp === "B1") {
      resultItem = MENU_ITEMS.find(item => item.id === "ceremonial");
    } else if (profile === "A3" || (profile === "A1" && temp === "B2" && goal === "C1")) {
      resultItem = MENU_ITEMS.find(item => item.id === "lavender");
    } else if (profile === "A4" || (profile === "A1" && temp === "B2" && goal === "C2")) {
      resultItem = MENU_ITEMS.find(item => item.id === "strawberry");
    } else {
      resultItem = MENU_ITEMS.find(item => item.id === "latte-classic");
    }

    setQuizResult(resultItem || MENU_ITEMS[0]);
    setQuizStep(QUIZ_QUESTIONS.length);
  };

  const resetQuiz = () => {
    setQuizStep(0);
    setQuizAnswers([]);
    setQuizResult(null);
  };

  // --- WHISKING SIMULATOR LOGIC ---
  const [whiskProgress, setWhiskProgress] = useState(0);
  const [isWhisking, setIsWhisking] = useState(false);
  const [bubbles, setBubbles] = useState([]);
  const lastMousePos = useRef({ x: 0, y: 0, time: 0 });
  const decayInterval = useRef(null);
  const simulatorRef = useRef(null);
  const whiskHandleRef = useRef(null);

  // Handle whisking movement calculations
  const handleWhiskMovement = (clientX, clientY) => {
    if (whiskProgress >= 100) return;

    const now = Date.now();
    const dt = now - lastMousePos.current.time;

    if (dt > 15) { // Throttle calculations slightly
      const dx = clientX - lastMousePos.current.x;
      const dy = clientY - lastMousePos.current.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const speed = dist / dt;

      // Speed threshold to consider it "whisking rapidly"
      if (speed > 0.4) {
        setIsWhisking(true);

        // Update whisk handle visually tracking mouse
        if (whiskHandleRef.current && simulatorRef.current) {
          const rect = simulatorRef.current.getBoundingClientRect();
          const x = clientX - rect.left - 15;
          const y = clientY - rect.top - 70;
          whiskHandleRef.current.style.left = `${x}px`;
          whiskHandleRef.current.style.top = `${y}px`;
        }

        // Increase progress
        setWhiskProgress(prev => {
          const next = Math.min(prev + speed * 0.9, 100);
          return next;
        });

        // Add dynamic bubble particle
        if (Math.random() < 0.35) {
          addBubble();
        }
      } else {
        setIsWhisking(false);
      }

      lastMousePos.current = { x: clientX, y: clientY, time: now };
    }
  };

  const addBubble = () => {
    const angle = Math.random() * Math.PI * 2;
    // Keep bubbles inside the 240px circle (radius 120px)
    const distance = Math.random() * 105;
    const x = 125 + Math.cos(angle) * distance;
    const y = 125 + Math.sin(angle) * distance;
    const size = Math.random() * 14 + 4;
    const id = Math.random().toString();

    setBubbles(prev => [...prev, { id, x, y, size }]);

    // Remove bubbles after 1.5 seconds
    setTimeout(() => {
      setBubbles(prev => prev.filter(b => b.id !== id));
    }, 1500);
  };

  // Passive decay effect: progress slowly drops if you stop whisking
  useEffect(() => {
    decayInterval.current = setInterval(() => {
      setWhiskProgress(prev => {
        if (prev > 0 && prev < 100 && !isWhisking) {
          return Math.max(prev - 0.7, 0);
        }
        return prev;
      });
    }, 100);

    return () => clearInterval(decayInterval.current);
  }, [isWhisking]);

  const handleMouseMove = (e) => {
    handleWhiskMovement(e.clientX, e.clientY);
  };

  const handleTouchMove = (e) => {
    if (e.touches && e.touches[0]) {
      handleWhiskMovement(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleMouseLeave = () => {
    setIsWhisking(false);
  };

  const resetSimulator = () => {
    setWhiskProgress(0);
    setIsWhisking(false);
    setBubbles([]);
  };

  // --- BOOKING SYSTEM LOGIC ---
  const [bookingDate, setBookingDate] = useState(null);
  const [bookingTime, setBookingTime] = useState(null);
  const [bookingName, setBookingName] = useState("");
  const [bookingEmail, setBookingEmail] = useState("");
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  // Generate next 7 days starting from current date
  const [availableDays, setAvailableDays] = useState([]);
  useEffect(() => {
    const days = [];
    const localeDays = ["Ne", "Po", "Út", "St", "Čt", "Pá", "So"];
    for (let i = 1; i <= 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      days.push({
        dateStr: d.getDate() + ". " + (d.getMonth() + 1) + ".",
        dayName: localeDays[d.getDay()],
        rawDate: d,
      });
    }
    setAvailableDays(days);
    setBookingDate(days[0].dateStr); // Default select tomorrow
  }, []);

  const timeSlots = ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30", "19:00"];

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (bookingDate && bookingTime && bookingName && bookingEmail) {
      setBookingSubmitted(true);
    }
  };

  const handleBookingReset = () => {
    setBookingSubmitted(false);
    setBookingName("");
    setBookingEmail("");
    setBookingTime(null);
  };

  return (
    <>
      <Header />

      {/* Floating Decorative Elements */}
      <img src="https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=100" alt="" className="floating-leaf-1" style={{ top: "15%", left: "5%" }} />
      <img src="https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=100" alt="" className="floating-leaf-2" style={{ top: "45%", right: "8%" }} />
      <img src="https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=100" alt="" className="floating-leaf-3" style={{ bottom: "25%", left: "8%" }} />

      {/* HERO SECTION */}
      <header id="hero" className="hero-section">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content">
              <span className="section-tag">Uji Ceremonial Matcha</span>
              <h1>Pure Zen,<br /><span>Whisked</span> for You</h1>
              <p>
                Zažijte rituál klidu a vyrovnané energie. Přinášíme vám ručně mletou, stoprocentně organickou matchu nejvyšší kvality přímo z vyhlášených stíněných zahrad v Uji v Kjótu.
              </p>
              <div className="hero-buttons">
                <a href="#menu" className="btn btn-primary">Prohlédnout Menu</a>
                <a href="#quiz" className="btn btn-secondary">Najít Svůj Nápoj</a>
              </div>
            </div>
            
            <div className="hero-visual">
              <div className="hero-image-wrapper">
                <img 
                  src="/matcha-ceremonial.png" 
                  alt="Ceremoniální Matcha Čaj v tradiční Chawan misce"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div className="hero-badge glass-panel">
                <span className="hero-badge-title">100% Organická</span>
                <span className="hero-badge-value">Uji, Kyoto 🇯🇵</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* FEATURE SECTION */}
      <section className="section container reveal-on-scroll">
        <div className="features-grid">
          <div className="feature-card glass-panel">
            <div className="feature-icon-wrapper">🌱</div>
            <h3>Stíněný Sběr</h3>
            <p>Čajové lístky jsou před sběrem 4 týdny zastíněny, což extrémně zvyšuje hladinu chlorofylu, L-theaninu a jasně zelenou barvu.</p>
          </div>
          <div className="feature-card glass-panel">
            <div className="feature-icon-wrapper">🗿</div>
            <h3>Kamenné Mlýny</h3>
            <p>Sušené lístky Tencha jsou pomalu mlety na žulových kamenných mlýnech rychlostí pouze 30 gramů za hodinu, aby se neztratilo aroma.</p>
          </div>
          <div className="feature-card glass-panel">
            <div className="feature-icon-wrapper">💆‍♀️</div>
            <h3>Čistá Energie</h3>
            <p>Unikátní kombinace kofeinu a L-theaninu uvolňuje energii postupně po dobu 4-6 hodin bez následného propadu a nervozity.</p>
          </div>
        </div>
      </section>

      {/* INTERACTIVE MATCHA QUIZ */}
      <section id="quiz" className="section container reveal-on-scroll">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <span className="section-tag">Osobní doporučení</span>
          <h2 className="section-title">Najděte Svůj Perfektní <span>Blend</span></h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            Odpovězte na 3 rychlé otázky a náš matcha mistr vám doporučí ideální nápoj na míru vašim chutím a dnešní náladě.
          </p>
        </div>

        <div className="quiz-wrapper glass-panel">
          {/* Progress bar */}
          {quizStep <= QUIZ_QUESTIONS.length && (
            <div className="quiz-progress-bar">
              {QUIZ_QUESTIONS.map((_, idx) => (
                <div 
                  key={idx} 
                  className={`quiz-progress-step ${idx === quizStep ? "active" : ""} ${idx < quizStep ? "completed" : ""}`}
                />
              ))}
            </div>
          )}

          {/* Quiz slides */}
          {quizStep < QUIZ_QUESTIONS.length ? (
            <div className="quiz-slide" key={quizStep}>
              <h3 className="quiz-question">{QUIZ_QUESTIONS[quizStep].question}</h3>
              <div className="quiz-options">
                {QUIZ_QUESTIONS[quizStep].options.map((option) => (
                  <button
                    key={option.id}
                    className={`quiz-option-card ${quizAnswers[quizStep] === option.id ? "selected" : ""}`}
                    onClick={() => handleQuizOption(option.id)}
                  >
                    <span className="quiz-option-title">{option.title}</span>
                    <span className="quiz-option-desc">{option.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            // Results Slide
            <div className="quiz-slide quiz-result-card">
              <div className="quiz-result-image" style={{ width: "160px", height: "160px", position: "relative" }}>
                <img 
                  src={quizResult.image} 
                  alt={quizResult.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <span className="quiz-result-tagline">Váš doporučený nápoj</span>
              <h3 className="quiz-result-title">{quizResult.name}</h3>
              <p className="quiz-result-desc">{quizResult.desc}</p>
              
              <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
                <button 
                  className="btn btn-primary"
                  onClick={() => {
                    setSelectedMenuItem(quizResult);
                  }}
                >
                  Zobrazit Podrobnosti
                </button>
                <button className="btn btn-secondary" onClick={resetQuiz}>
                  Zkusit Znovu ↺
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* PREMIUM MENU SECTION */}
      <section id="menu" className="section container reveal-on-scroll">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <span className="section-tag">Exkluzivní Menu</span>
          <h2 className="section-title">Chuťový Zážitek v <span>Každém Doušku</span></h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            Prozkoumejte naši pečlivě navrženou nabídku. Od staletých čajových rituálů po inovativní ledové speciály a lahodné dezerty.
          </p>
        </div>

        <div className="menu-filters">
          <button 
            className={`menu-filter-btn ${menuFilter === "all" ? "active" : ""}`}
            onClick={() => setMenuFilter("all")}
          >
            Všechno
          </button>
          <button 
            className={`menu-filter-btn ${menuFilter === "rituals" ? "active" : ""}`}
            onClick={() => setMenuFilter("rituals")}
          >
            Rituály & Teplé
          </button>
          <button 
            className={`menu-filter-btn ${menuFilter === "iced" ? "active" : ""}`}
            onClick={() => setMenuFilter("iced")}
          >
            Ledové Speciály
          </button>
          <button 
            className={`menu-filter-btn ${menuFilter === "desserts" ? "active" : ""}`}
            onClick={() => setMenuFilter("desserts")}
          >
            Matcha Dezerty
          </button>
        </div>

        {/* Menu Grid */}
        <div className="menu-grid">
          {filteredMenuItems.map((item) => (
            <div key={item.id} className="menu-card glass-panel">
              <div className="menu-card-image">
                <img 
                  src={item.image} 
                  alt={item.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <span className="menu-card-tag">{item.category === "rituals" ? "Rituál" : item.category === "iced" ? "Ledový" : "Dezert"}</span>
              </div>
              <div className="menu-card-body">
                <div className="menu-card-header">
                  <h3 className="menu-card-title">{item.name}</h3>
                  <span className="menu-card-price">{item.price}</span>
                </div>
                <p className="menu-card-desc">{item.desc}</p>
                <div className="menu-card-actions">
                  <span className="menu-card-origin">📍 {item.origin}</span>
                  <button 
                    className="menu-card-link"
                    onClick={() => setSelectedMenuItem(item)}
                  >
                    Detail nápoje ➔
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MENU DETAIL MODAL/DRAWER */}
      {selectedMenuItem && (
        <div 
          className={`menu-modal-overlay active`}
          onClick={() => setSelectedMenuItem(null)}
        >
          <div 
            className="menu-modal-content glass-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="menu-modal-header-img">
              <img 
                src={selectedMenuItem.image} 
                alt={selectedMenuItem.name}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <button 
                className="menu-modal-close-btn"
                onClick={() => setSelectedMenuItem(null)}
              >
                ✕
              </button>
            </div>
            
            <div className="menu-modal-body">
              <div className="menu-modal-title-row">
                <h3 className="menu-modal-title">{selectedMenuItem.name}</h3>
                <span className="menu-modal-price">{selectedMenuItem.price}</span>
              </div>
              <span className="menu-modal-tagline">{selectedMenuItem.tagline}</span>
              
              <p className="menu-modal-text">{selectedMenuItem.desc}</p>
              
              <div className="menu-modal-details-grid">
                <div className="menu-modal-detail-item">
                  <span className="menu-modal-detail-label">Původ lístků</span>
                  <span className="menu-modal-detail-value">{selectedMenuItem.origin}</span>
                </div>
                <div className="menu-modal-detail-item">
                  <span className="menu-modal-detail-label">Třída Matchy</span>
                  <span className="menu-modal-detail-value">{selectedMenuItem.grade}</span>
                </div>
                <div className="menu-modal-detail-item">
                  <span className="menu-modal-detail-label">Chuťové tóny</span>
                  <span className="menu-modal-detail-value" style={{ fontSize: "0.9rem" }}>{selectedMenuItem.sensory}</span>
                </div>
              </div>
              
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <a href="#ceremony" className="btn btn-primary" onClick={() => setSelectedMenuItem(null)}>
                  Ochutnat na obřadu 🍵
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MATCH WHISKING SIMULATOR */}
      <section id="whisk" className="section container reveal-on-scroll">
        <div className="sim-container glass-panel" style={{ padding: "4rem" }}>
          <div>
            <span className="section-tag">Interaktivní hra</span>
            <h2 className="section-title">Vyšlehejte si Svůj <span>Vlastní Šálek</span></h2>
            <p style={{ fontSize: "1.1rem", marginBottom: "2rem" }}>
              Tradiční matcha čaj se připravuje energickým šleháním bambusovým chasenem (metličkou) ve tvaru písmene 'W'. Vyzkoušejte si tento meditativní proces digitálně!
            </p>
            <p style={{ marginBottom: "2.5rem" }}>
              Najedete myší do černé misky vpravo (na mobilu dotykem) a **rychle kmitejte sem a tam**. Sledujte, jak se v misce tvoří krémová světle zelená pěna a stoupá úroveň našlehání.
            </p>
            
            {whiskProgress >= 100 ? (
              <div className="booking-success-message" style={{ textAlign: "left", padding: "0" }}>
                <div className="success-icon-ring" style={{ width: "60px", height: "60px", fontSize: "1.75rem", marginBottom: "1rem" }}>✓</div>
                <h4 style={{ fontSize: "1.5rem", color: "var(--leaf-emerald)", marginBottom: "0.5rem" }}>Dokonale Našleháno! 🍵</h4>
                <p style={{ marginBottom: "1.5rem" }}>Vaše matcha má perfektní mikro-pěnu (koiai) a je připravena k podávání. Nyní si přijďte vyzkoušet ten skutečný obřad k nám!</p>
                <button className="btn btn-primary" onClick={resetSimulator}>Zkusit šlehat znovu ↺</button>
              </div>
            ) : (
              <div className="sim-dashboard">
                <div className="sim-progress-track">
                  <div className="sim-progress-bar" style={{ width: `${whiskProgress}%` }}></div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem", fontWeight: "600" }}>
                  <span>Úroveň našlehání: {Math.round(whiskProgress)}%</span>
                  <span style={{ color: isWhisking ? "var(--leaf-emerald)" : "var(--text-muted)" }}>
                    {isWhisking ? "Šlehání aktivní! 🔥" : "Čekám na šlehání..."}
                  </span>
                </div>
              </div>
            )}
          </div>

          <div 
            className="sim-interface"
            ref={simulatorRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onTouchMove={handleTouchMove}
            style={{ cursor: whiskProgress < 100 ? "none" : "default" }}
          >
            <div className={`sim-bowl-outer ${isWhisking ? "whisking" : ""}`}>
              <div className="sim-liquid" style={{
                background: whiskProgress >= 100 
                  ? "radial-gradient(circle at center, #72ba82 0%, #2f5635 100%)"
                  : `radial-gradient(circle at center, rgb(${53 + whiskProgress * 0.6}, ${98 + whiskProgress * 0.8}, ${59 + whiskProgress * 0.7}) 0%, rgb(${28 + whiskProgress * 0.15}, ${54 + whiskProgress * 0.3}, ${32 + whiskProgress * 0.15}) 100%)`
              }}>
                <div 
                  className="sim-foam" 
                  style={{ opacity: whiskProgress / 100 }}
                />
                
                {/* Simulated Floating Foam Bubbles */}
                <div className="sim-bubble-layer">
                  {bubbles.map(bubble => (
                    <div 
                      key={bubble.id}
                      className="sim-bubble"
                      style={{
                        left: `${bubble.x}px`,
                        top: `${bubble.y}px`,
                        width: `${bubble.size}px`,
                        height: `${bubble.size}px`,
                        opacity: whiskProgress / 120,
                        animation: "float 2s ease-in-out infinite alternate"
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Custom bamboo whisk following the mouse pointer */}
            {whiskProgress < 100 && (
              <div 
                ref={whiskHandleRef}
                className={`sim-whisk-handle ${lastMousePos.current.x > 0 ? "active" : ""} ${isWhisking ? "animating" : ""}`}
              >
                <div className="sim-whisk-tines"></div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* MATCHA ACADEMY SECTION */}
      <section id="academy" className="section container reveal-on-scroll">
        <div className="academy-grid">
          <div className="step-list">
            <span className="section-tag">Matcha Akademie</span>
            <h2 className="section-title">Jak Správně Připravit <span>Matcha Rituál</span></h2>
            
            <div className="step-item active">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Prosátí Prášku</h3>
                <p>Prosátí 1.5 - 2 gramů matcha prášku přes jemné sítko do misky chawan zabrání vzniku hrudek a zajistí dokonale hladkou texturu.</p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Správná Teplota Vody</h3>
                <p>Čaj zalijte cca 70 ml měkké, filtrované vody o teplotě přesně 75-80 °C. Vařící voda matcha čaj spálí a způsobí nepříjemnou hořkost.</p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Šlehání Chasenem</h3>
                <p>Pomocí bambusové metličky chasen šlehejte čaj zprudka zápěstím ve tvaru písmene 'W' po dobu 30-45 vteřin, dokud se nevytvoří bohatá nefritová pěna.</p>
              </div>
            </div>
          </div>

          <div className="academy-visual">
            <img 
              src="/iced-lavender-matcha.png" 
              alt="Příprava čaje Matcha" 
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        </div>
      </section>

      {/* BOOKING / CEREMONY SECTION */}
      <section id="ceremony" className="section container reveal-on-scroll">
        <div className="booking-grid glass-panel" style={{ overflow: "hidden", borderRadius: "32px" }}>
          {/* Reservation Form */}
          <div className="booking-form">
            <span className="section-tag">Zážitek na vlastní kůži</span>
            <h2 className="section-title" style={{ fontSize: "2.25rem", marginBottom: "1.5rem" }}>Rezervujte si <span>Obřad</span></h2>
            
            {bookingSubmitted ? (
              <div className="booking-success-message">
                <div className="success-icon-ring">✓</div>
                <h3>Rezervace Byla Úspěšně Odeslána!</h3>
                <p style={{ margin: "1rem auto 2rem", maxWidth: "420px" }}>
                  Těšíme se na vás. Potvrzení rezervace pro jméno <strong>{bookingName}</strong> na <strong>{bookingDate} v {bookingTime}</strong> bylo odesláno na e-mail <strong>{bookingEmail}</strong>.
                </p>
                <button className="btn btn-primary" onClick={handleBookingReset}>
                  Vytvořit Další Rezervaci
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit}>
                <div className="form-group">
                  <label className="form-label">Jméno a Příjmení</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="Např. Jan Novák" 
                    value={bookingName}
                    onChange={(e) => setBookingName(e.target.value)}
                    className="form-input" 
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label">E-mailová Adresa</label>
                  <input 
                    type="email" 
                    required 
                    placeholder="Např. jan.novak@email.cz" 
                    value={bookingEmail}
                    onChange={(e) => setBookingEmail(e.target.value)}
                    className="form-input" 
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Vyberte Datum (Příštích 7 dní)</label>
                  <div className="booking-calendar-grid">
                    {availableDays.map((day) => (
                      <button
                        key={day.dateStr}
                        type="button"
                        onClick={() => setBookingDate(day.dateStr)}
                        className={`calendar-day-btn ${bookingDate === day.dateStr ? "selected" : ""}`}
                      >
                        <span style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                          <span style={{ fontSize: "0.7rem", textTransform: "uppercase", opacity: "0.8" }}>{day.dayName}</span>
                          <span style={{ fontSize: "1rem", fontWeight: "700" }}>{day.dateStr.split(".")[0]}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Vyberte Čas</label>
                  <div className="booking-time-grid">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setBookingTime(time)}
                        className={`time-btn ${bookingTime === time ? "selected" : ""}`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary w-full"
                  style={{ marginTop: "1rem" }}
                  disabled={!bookingDate || !bookingTime}
                >
                  Potvrdit Rezervaci Obřadu
                </button>
              </form>
            )}
          </div>

          {/* Luxury Ceremony Info Panel */}
          <div className="booking-info-panel" style={{ backgroundColor: "var(--forest-deep)" }}>
            <h3>Tradiční Čajový Rituál</h3>
            <p>
              Zažijte meditační hloubku japonské čajové kultury přímo v centru našeho baru. Náš certifikovaný čajový mistr vás provede staletým rituálem přípravy čaje matcha.
            </p>
            
            <ul className="booking-feature-list">
              <li className="booking-feature-item">
                <span className="booking-feature-icon">✨</span>
                <span>Exkluzivní výklad historie a filozofie čaje (60 minut)</span>
              </li>
              <li className="booking-feature-item">
                <span className="booking-feature-icon">✨</span>
                <span>Degustace 3 různých jednodruhových obřadních tříd z Uji</span>
              </li>
              <li className="booking-feature-item">
                <span className="booking-feature-icon">✨</span>
                <span>Tradiční japonské sladkosti Wagashi v ceně</span>
              </li>
              <li className="booking-feature-item">
                <span className="booking-feature-icon">✨</span>
                <span>Praktická ukázka šlehání a zapůjčení obřadního chasen náčiní</span>
              </li>
            </ul>

            <div className="booking-price-row">
              <span className="booking-price-label">Cena za osobu</span>
              <span className="booking-price-value">490 Kč</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Global CSS overrides for page animations */}
      <style jsx global>{`
        /* Scroll reveal effects */
        .reveal-on-scroll {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.8s ease, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .reveal-on-scroll.revealed {
          opacity: 1;
          transform: translateY(0);
        }

        .w-full {
          width: 100%;
        }
      `}</style>
    </>
  );
}
