import React, { useState } from 'react';
import { 
  Sparkles, CheckCircle2, ShieldCheck, Zap, BookOpen, 
  TrendingUp, Video, Cpu, MessageSquare, Award, 
  HelpCircle, ChevronRight, Star, ShoppingCart, 
  ArrowRight, X, Copy, Check, ExternalLink, Play
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState(0);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [coverModalOpen, setCoverModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [selectedDay, setSelectedDay] = useState<number | null>(1);
  const [paymentMethod, setPaymentMethod] = useState<'telebirr' | 'cbe' | 'chapa'>('telebirr');

  const incomePaths = [
    {
      title: "1. AI ሞቲቬሽን እና ስቶይክሲዝም",
      en: "Stoicism & Motivation Pages",
      desc: "በሰው ልጆች ስሜት ላይ ተመስርተው የሚሠሩ (Motivation & Stoic Wisdom) ገጾች በTikTok ላይ እጅግ ከፍተኛ ቪው (Views) እና ፎሎወር ያገኛሉ።",
      chips: ["ElevenLabs Voiceover", "Midjourney visuals", "CapCut Auto-Captions", "High RPM"]
    },
    {
      title: "2. ሉክዠሪ እና ማይንድሴት",
      en: "Luxury & High-Value Mindset",
      desc: "የሀብታሞች አኗኗር፣ የቢዝነስ αποφሶቶች እና የsuccess አባባሎች የተሞሉ ገጾች ለብራንድ ስፖንሰርሺፕ እና ለአፊሊየት ማርኬቲንግ ፍጹም ናቸው።",
      chips: ["B-roll stacking", "Cinematic AI", "Psychology Hooks", "Brand Deals"]
    },
    {
      title: "3. ታሪካዊ እና ሚስጥራዊ ስቶሪስ",
      en: "Dark History & Mysteries",
      desc: "ሰዎች እስከመጨረሻው እንዲቆዩ (High Retention) የሚያደርጉ አስገራሚ ታሪኮች፣ ሚስጥሮች እና አፈ-ታሪኮች በAI ተደግፈው በጅምላ ይመረታሉ።",
      chips: ["ScriptGPT", "AI Narration", "Retention Edits", "Viral Loops"]
    },
    {
      title: "4. ቴክ እና ጋድጄት ሪቪው",
      en: "Future Tech & AI Gadgets",
      desc: "አዳዲስ አርቴፊሻል ኢንተለጀንስ መሳሪያዎችን እና የወደፊት ቴክኖሎጂዎችን የሚያስተዋውቁ ገጾች በፍጥነት ቫይራል ይሆናሉ።",
      chips: ["Product Hunt", "AI Product Demos", "Affiliate Links", "Commission"]
    },
    {
      title: "5. አፊሊየት እና ሲፒኤ ማርኬቲንግ",
      en: "CPA & Digital Affiliate",
      desc: "ምንም አይነት ፖስታ ሳይቀሩ ዲጂታል ምርቶችን፣ ኢ-ቡኮችን እና የሶፍትዌር ሰብስክሪፕሽኖችን በቲክቶክ ባዮ ሊንክ በመሸጥ ኮሚሽን መሰብሰብ።",
      chips: ["ClickBank", "Digistore24", "Bio Link Funnels", "USD Payouts"]
    },
    {
      title: "6. የዩኬ/ዩኤስ ክርኤተር ሪዋርድስ",
      en: "TikTok Creator Rewards Program",
      desc: "ዩኬ (UK) ወይም ዩኤስ (US) በቪው ብዛት ዶላር የሚከፍለውን የቲክቶክ ፕሮግራም በሰነድ እና በቪፒኤን አሰራር በመጠቀም ገቢ መጋራት።",
      chips: ["US/UK Accounts", "RPM Optimization", "Crypto Payout", "Dollar Income"]
    }
  ];

  const dayDetails: Record<number, { title: string; desc: string; task: string }> = {
    1: { title: "ቀን 1: የቲኬት ቆጠራ እና የስኬት ማዕቀፍ", desc: "የውጭ ሀገር (US/UK) ቲክቶክ አካውንት በትክክል መክፈት እና ሴቲንግ ማስተካከል", task: "አካውንት ማቀናበር እና ኒች መምረጥ" },
    5: { title: "ቀን 5: የAI መሳሪያዎች ማቀናበሪያ", desc: "ChatGPT፣ ElevenLabs እና CapCut ፕሮፌሽናል አጠቃቀም", task: "32+ AI ሶፍትዌሮችን ማስተዋወቅ" },
    10: { title: "ቀን 10: የመጀመሪያዎቹ 10 ቪዲዮዎች ማምረት", desc: "በጅምላ (Batch Production) ቪዲዮዎችን ማዘጋጀት", task: "10 ቪዲዮዎችን በ1 ሰዓት ውስጥ ማጠናቀቅ" },
    15: { title: "ቀን 15: የቫይራል ሀክስ (Viral Hooks) አጠቃቀም", desc: "ሰዎች የመጀመሪያዎቹን 3 ሰከንዶች እንዲያዩ ማድረግ", task: "100+ መሪ ሀክሶችን መሞከር" },
    20: { title: "ቀን 20: አልጎሪዝምን መስበር (Algorithm Hacking)", desc: "ቲክቶክ ፎር ዩ (For You Page) ላይ በቋሚነት ለመታየት የሚረዱ ስልቶች", task: "Engagement ትንተና" },
    25: { title: "ቀን 25: የባዮ ሊንክ እና የሞቲቬሽን ፈንል ማቀናበር", desc: "ገቢ ማስገኛ ሊንኮችን በባዮ ማስቀመጥ", task: "Affiliate Funnel ማገናኘት" },
    30: { title: "ቀን 30: የዶላር ገቢ ማውጣት እና ማስፋፋት", desc: "የመጀመሪያውን ዶላር ማየት እና 2ኛ እና 3ኛ ገጽ መክፈት", task: "Scale & Automate" }
  };

  const handleBuyClick = () => {
    window.open('https://ye-buna.com/kassahunmulatu?ref=product_detail&product=6b133d7b33df5_kassahunmulatu', '_blank');
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen relative text-[#f1f3ff] selection:bg-[#ffcb45] selection:text-[#000]">
      {/* Sky Ambient Glow Background */}
      <div className="sky pointer-events-none fixed inset-0 z-[-1] overflow-hidden">
        <i className="absolute top-[38%] left-[-120px] w-[420px] h-[420px] bg-[#3b5bff] rounded-full blur-[70px] opacity-50 animate-drift"></i>
        <i className="absolute top-[8%] right-[-140px] w-[380px] h-[380px] bg-[#a23bff] rounded-full blur-[70px] opacity-50 animate-drift-rev"></i>
        <i className="absolute bottom-[-140px] left-[30%] w-[300px] h-[300px] bg-[#ff8a00] rounded-full blur-[70px] opacity-22 animate-drift"></i>
      </div>

      {/* Top Navbar */}
      <header className="top sticky top-0 z-30 backdrop-blur-md border-b border-[#ffffff1f] bg-[#050818b8]">
        <div className="wrap max-w-[1120px] mx-auto px-5 h-[58px] flex justify-between items-center">
          <a href="#" className="brand font-extrabold text-[19px] tracking-[0.16em] text-[#ffcb45] flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 bg-[#ffcb45] rounded-full shadow-[0_0_12px_#ffcb45]"></span>
            EZANA SHOP
          </a>
          <button 
            onClick={handleBuyClick}
            className="mini font-extrabold text-[15px] text-[#1a1200] bg-gradient-to-b from-[#ffe07a] via-[#ffcb45] to-[#ff9a00] rounded-full px-4 py-2.5 shadow-[0_6px_18px_#ffaa0059] cursor-pointer hover:scale-105 transition-transform"
          >
            አሁኑኑ ይግዙ - 499 ብር
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero py-8 md:py-14 relative overflow-hidden">
        <div className="wrap max-w-[1120px] mx-auto px-5 grid md:grid-cols-[1.08fr_0.92fr] gap-8 items-center">
          
          <div className="copy flex flex-col">
            <div className="pill inline-flex items-center gap-2.5 bg-[#788cff24] border border-[#8ca0ff61] rounded-full px-3.5 py-2 text-[14px] font-bold text-[#dfe6ff] self-start mb-4">
              <span className="bg-[#ffcb45] text-[#1a1200] font-extrabold text-[12px] px-2 py-0.5 rounded-full tracking-wider">አዲስ እትም</span>
              🔥 የ2025/26 የቲክቶክ አውቶሜሽን መመሪያ (አማርኛ + English)
            </div>

            <h1 className="text-[32px] md:text-[54px] font-black leading-[1.18] tracking-tight mb-4">
              ቲክቶክ አውቶሜሽን በ30 ቀናት ውስጥ — <span className="g bg-gradient-to-r from-[#ffe58a] via-[#ffcb45] to-[#ff9a00] bg-clip-text text-transparent">ፊትዎን ሳያሳዩ</span> የቲክቶክ ገቢ ይገንቡ
            </h1>

            <p className="lead text-[#cdd4f5] text-[17px] md:text-[19px] leading-relaxed mb-6 max-w-[36em]">
              ካሜራ ፊት መቆም አያስፈልግም! በ<b>AI (Artificial Intelligence)</b> መሳሪያዎች በመታገዝ የውጭ ሀገር (US/UK) ቲክቶክ ገጽ አሳድገው ዶላር ማግኘት የሚጀምሩበት ፍጹም እርምጃ-በ-እርምጃ መመሪያ።
            </p>

            <div className="cta mt-2">
              <button 
                onClick={handleBuyClick}
                className="btn w-full md:w-auto min-h-[62px] font-black text-[20px] text-[#1a1200] bg-gradient-to-b from-[#ffe88f] via-[#ffcb45] to-[#ff9a00] rounded-full px-8 py-4 flex items-center justify-center gap-3 shadow-[inset_0_0_0_1px_#ffffff59,0_10px_0_-4px_#b96a00,0_18px_44px_#ffa00080] cursor-pointer hover:translate-y-[-2px] transition-all relative overflow-hidden group"
              >
                <ShoppingCart className="w-6 h-6 text-[#1a1200]" />
                <span>መጽሐፉን አሁን ይግዙ (499 ብር)</span>
                <small className="bg-black/20 text-white rounded-full px-2.5 py-1 text-[13px] font-extrabold">Instant PDF</small>
              </button>

              <div className="under flex flex-wrap gap-4 mt-3 text-[14.5px] text-[#aab2d8]">
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 bg-[#2ee59d] rounded-full shadow-[0_0_10px_#2ee59d]"></span> ወዲያውኑ በTelegram/Email ይደርሳል</span>
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 bg-[#2ee59d] rounded-full shadow-[0_0_10px_#2ee59d]"></span> አማርኛ እና እንግሊዝኛ በአንድ ላይ</span>
              </div>
            </div>
          </div>

          {/* 3D Interactive eBook Cover Showcase */}
          <div className="bookwrap relative aspect-[3/4] w-full max-w-[380px] mx-auto my-4 group cursor-pointer" onClick={() => setCoverModalOpen(true)}>
            <div className="absolute inset-6 bg-gradient-to-r from-[#3b9dff] via-[#8f5bff] to-[#ff4fd0] filter blur-[55px] opacity-75 rounded-full animate-spin-slow pointer-events-none"></div>
            
            <div className="relative w-full h-full rounded-[24px] overflow-hidden border-2 border-[#ffcb4588] shadow-[0_30px_70px_#000000cc] transition-transform duration-500 group-hover:scale-105 group-hover:rotate-1 animate-float">
              <img 
                src="/assets/aistudio/Gemini_Generated_Image_ve1tb5ve1tb5ve1t_3fa062e3.jpeg" 
                alt="ቲክቶክ አውቶሜሽን በ30 ቀናት ውስጥ - eBook Cover" 
                className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050818e6] via-transparent to-transparent opacity-85 flex flex-col justify-end p-5">
                <span className="text-[12px] font-extrabold text-[#ffcb45] tracking-[0.2em] uppercase mb-1">✨ 3D HANGING EBOOK PREVIEW</span>
                <p className="text-[14px] font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#ffcb45]" /> በግልጽ ለማየት እዚህ ይጫኑ (Click to Zoom)
                </p>
              </div>
            </div>

            {/* Floating Tags */}
            <div className="tag t1 absolute bottom-[8%] left-[-20px] md:left-[-35px] bg-[#0c1234ea] backdrop-blur-md border border-[#a0b4ff73] rounded-2xl p-3.5 shadow-2xl animate-float">
              <span className="text-[12px] text-[#aab2d8] font-bold">የተሳካለት እቅድ</span>
              <b className="text-[20px] font-black text-white">30 ቀናት</b>
            </div>

            <div className="tag t2 absolute top-0 right-[-20px] md:right-[-35px] bg-[#0c1234ea] backdrop-blur-md border border-[#a0b4ff73] rounded-2xl p-3.5 shadow-2xl animate-float-slow">
              <span className="text-[12px] text-[#aab2d8] font-bold">ምንም ካሜራ የለም</span>
              <b className="text-[20px] font-black text-[#ffcb45]">100% Faceless</b>
            </div>
          </div>

        </div>
      </section>

      {/* Marquee Ticker */}
      <div className="mq border-t border-b border-[#ffffff1f] bg-[#ffffff08] my-8 overflow-hidden">
        <ul className="animate-slide flex gap-4 py-3.5 w-max list-none">
          {["ChatGPT Prompts", "ElevenLabs Voiceover", "CapCut Templates", "US/UK TikTok Accounts", "100 Viral Hooks", "Faceless Niches", "Creator Rewards", "AI Video Automation", "Dollar Income", "ChatGPT Prompts", "ElevenLabs Voiceover", "CapCut Templates", "US/UK TikTok Accounts", "100 Viral Hooks", "Faceless Niches"].map((item, idx) => (
            <li key={idx} className="font-bold text-[15px] text-[#dbe2ff] border border-[#ffffff1f] bg-[#ffffff12] rounded-full px-5 py-2 flex items-center gap-2.5 whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-[#ffcb45] shadow-[0_0_10px_#ffcb45]"></span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Stats Section */}
      <section className="sec py-12">
        <div className="wrap max-w-[1120px] mx-auto px-5">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="eyebrow text-[13px] font-extrabold tracking-[0.2em] uppercase text-[#27d7f0]">በቁጥር ሲታይ (What's Inside)</span>
            <h2 className="text-[28px] md:text-[40px] font-black mt-2 mb-3">በዚህ መጽሐፍ ውስጥ ምን ያገኛሉ?</h2>
            <p className="sub text-[#aab2d8]">በሺዎች የሚቆጠሩ ሰዎችን ስኬት ያረጋገጠ የተሟላ የዲጂታል ቢዝነስ ማዕቀፍ።</p>
          </div>

          <div className="stats grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { num: "32+", label: "ኃይለኛ የAI ቪዲዮ እና የድምፅ መሳሪያዎች (AI Tools Directory)", a: "#3b9dff", b: "#8f5bff" },
              { num: "255+", label: "ለ ChatGPT እና Midjourney የሚሆኑ ትክክለኛ Prompts", a: "#8f5bff", b: "#ff4fd0" },
              { num: "100", label: "ሰዎች አይናቸውን ከስክሪኑ እንዳይነቅሉ የሚያደርጉ Viral Hooks", a: "#ff4fd0", b: "#ffcb45" },
              { num: "60", label: "ከፍተኛ RPM (ዶላር) የሚከፍሉ የተመረጡ Faceless ኒቾች", a: "#ffcb45", b: "#2ee59d" },
              { num: "30", label: "ቀን በቀን የሚመራዎ የተግባር እቅድ (Step-by-Step Roadmap)", a: "#2ee59d", b: "#3b9dff" },
              { num: "100%", label: "ፊትዎን ሳያሳዩ እና ድምጽዎን ሳይጠቀሙ የሚሰራ ስልት", a: "#3b9dff", b: "#8f5bff" }
            ].map((stat, i) => (
              <div key={i} className="card p-5 relative overflow-hidden rounded-[22px] border border-[#ffffff1f] bg-gradient-to-b from-[#ffffff16] to-[#ffffff08] shadow-xl">
                <div 
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{ background: `linear-gradient(90deg, ${stat.a}, ${stat.b})` }}
                ></div>
                <b 
                  className="text-[38px] md:text-[50px] font-black block tracking-tight"
                  style={{ background: `linear-gradient(120deg, ${stat.a}, ${stat.b})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
                >
                  {stat.num}
                </b>
                <span className="text-[15px] font-bold text-[#dfe5ff] mt-2 block leading-snug">{stat.label}</span>
              </div>
            ))}
          </div>

          {/* Honest Reality Check Card */}
          <div className="honest card mt-6 p-6 md:p-8 rounded-[22px] border border-[#ffcb4573] bg-gradient-to-br from-[#ffcb4526] to-[#ff9a000a]">
            <h3 className="text-[22px] md:text-[28px] font-black text-white">⚠️ ልብ ይበሉ — ይህ ተራ ቲዎሪ አይደለም!</h3>
            <p className="text-[#e4e8ff] mt-2.5 text-[16px] leading-relaxed">
              ብዙዎች ኢንተርኔት ላይ ስለ ቲክቶክ አውቶሜሽን ያወራሉ ነገር ግን ትክክለኛውን የAI ቴምፕሌት፣ የቪፒኤን አሰራር፣ እና የውጭ ሀገር አካውንት አከፋፈት አይነግሩዎትም። ይህ መጽሐፍ ከ A እስከ Z ሁሉንም ምስጢሮች ያለ ምንም መሠወር በግልጽ ያስቀምጣል።
            </p>
          </div>
        </div>
      </section>

      {/* 6 Income Paths Tabs Section */}
      <section className="sec py-12">
        <div className="wrap max-w-[1120px] mx-auto px-5">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="eyebrow text-[13px] font-extrabold tracking-[0.2em] uppercase text-[#27d7f0]">ገቢ ማስገኛ መንገዶች</span>
            <h2 className="text-[28px] md:text-[40px] font-black mt-2 mb-3">በመጽሐፉ ውስጥ የተካተቱ 6ቱ የገቢ መንገዶች</h2>
            <p className="sub text-[#aab2d8]">ለእርስዎ የሚስማማውን ኒች በመምረጥ ዛሬውኑ ስራ ይጀምሩ።</p>
          </div>

          {/* Tabs header */}
          <div className="tabs flex overflow-x-auto gap-2.5 pb-3 mb-4 scrollbar-none">
            {incomePaths.map((path, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                aria-selected={activeTab === idx}
                className={`tab border border-[#ffffff1f] font-extrabold text-[15px] px-4 py-3 rounded-full cursor-pointer whitespace-nowrap transition-all ${
                  activeTab === idx 
                    ? 'bg-gradient-to-r from-[#7fd4ff] via-[#3b9dff] to-[#8f5bff] text-white border-transparent shadow-[0_8px_24px_#5078ff73]' 
                    : 'bg-[#ffffff0f] text-[#dbe2ff] hover:bg-[#ffffff18]'
                }`}
              >
                {path.title}
              </button>
            ))}
          </div>

          {/* Active Tab Panel */}
          <div className="panel card p-6 md:p-8 rounded-[22px] border border-[#7896ff66] bg-gradient-to-br from-[#ffffff16] to-[#ffffff08] shadow-xl">
            <h3 className="text-[22px] md:text-[28px] font-black text-white mb-2">{incomePaths[activeTab].title}</h3>
            <p className="text-[14px] text-[#27d7f0] font-bold mb-3">{incomePaths[activeTab].en}</p>
            <p className="text-[#d6dcfa] text-[16px] md:text-[17px] leading-relaxed mb-6">{incomePaths[activeTab].desc}</p>
            
            <div className="flex flex-wrap gap-2.5">
              {incomePaths[activeTab].chips.map((chip, cIdx) => (
                <span key={cIdx} className="font-extrabold text-[14px] text-[#d7ecff] bg-[#3b9dff29] border border-[#3b9dff73] rounded-full px-4 py-2">
                  ✓ {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What You Get Section */}
      <section className="sec py-12">
        <div className="wrap max-w-[1120px] mx-auto px-5">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="eyebrow text-[13px] font-extrabold tracking-[0.2em] uppercase text-[#27d7f0]">ጥቅል ዝርዝር</span>
            <h2 className="text-[28px] md:text-[40px] font-black mt-2 mb-3">ሲገዙ የሚያገኙት ሙሉ ጥቅል (Package Contents)</h2>
            <p className="sub text-[#aab2d8]">በአንድ ክፍያ ሁሉንም አስፈላጊ መሳሪያዎች እና መመሪያዎች ያገኛሉ።</p>
          </div>

          <div className="gets grid md:grid-cols-2 gap-4">
            {[
              { title: "የሙሉ ቀን መመሪያ (eBook in Amharic & English)", desc: "ከ A እስከ Z የሚወስድዎ ከ 150+ ገጾች በላይ ጥልቅ እና በቀላሉ የሚገባ መጽሐፍ።", a: "#3b9dff", b: "#8f5bff" },
              { title: "32+ AI Tools Directory & Prompts", desc: "ቪዲዮ በሰከንዶች ውስጥ የሚሰሩ፣ ድምፅ የሚቀይሩ እና ጽሑፍ የሚያዘጋጁ የተረጋገጡ ሶፍትዌሮች ዝርዝር።", a: "#8f5bff", b: "#ff4fd0" },
              { title: "100+ Viral Hooks Templates", desc: "ሰዎች ቪዲዮዎ ላይ እንዲቆሙ የሚያደርጉ የመጀመሪያዎቹ 3 ሰከንዶች ቀመሮች።", a: "#ff4fd0", b: "#ffcb45" },
              { title: "የውጭ ሀገር (US/UK) አካውንት አከፋፈት", desc: "በኢትዮጵያ ሆኖ እንዴት የውጭ ሀገር ቲክቶክ ሞቲኔትድ አካውንት መክፈት እንደሚቻል ሚስጥራዊ ስልት።", a: "#ffcb45", b: "#2ee59d" }
            ].map((item, idx) => (
              <div key={idx} className="card p-6 rounded-[18px] border border-[#ffffff1f] bg-gradient-to-br from-[#ffffff14] to-[#ffffff08] flex items-start gap-4">
                <div 
                  className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-lg"
                  style={{ background: `linear-gradient(140deg, ${item.a}, ${item.b})` }}
                >
                  <Check className="w-6 h-6 text-white stroke-[2.5]" />
                </div>
                <div>
                  <h4 className="text-[18px] font-black text-white mb-1.5">{item.title}</h4>
                  <p className="text-[15px] text-[#aab2d8] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 30-Day Grid Interactive Section */}
      <section className="sec py-12">
        <div className="wrap max-w-[1120px] mx-auto px-5">
          <div className="card p-6 md:p-8 rounded-[22px] border border-[#ffffff1f] bg-gradient-to-br from-[#ffffff16] to-[#ffffff08]">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
              <div>
                <span className="eyebrow text-[13px] font-extrabold tracking-[0.2em] uppercase text-[#ffcb45]">የ30 ቀናት የተግባር እቅድ</span>
                <h3 className="text-[24px] md:text-[32px] font-black mt-1">ቀን በ ቀን የሚመራዎት ስልጠና</h3>
              </div>
              <span className="text-[14px] font-extrabold text-[#ffcb45] bg-[#ffcb451a] border border-[#ffcb4544] px-4 py-2 rounded-full">
                ቀን {selectedDay} ተመርጧል (Click day to view)
              </span>
            </div>

            <div className="grid grid-cols-6 md:grid-cols-10 gap-2.5 my-4">
              {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => {
                const isSelected = selectedDay === day;
                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDay(day)}
                    className={`aspect-square font-black text-[15px] rounded-xl border flex flex-col items-center justify-center cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-gradient-to-br from-[#ffe58a] to-[#ff9a00] text-[#1a1200] border-transparent shadow-[0_0_16px_#ffb4288c] scale-105'
                        : day <= 10
                        ? 'bg-[#3b9dff22] text-[#3b9dff] border-[#3b9dff55] hover:bg-[#3b9dff44]'
                        : 'bg-[#ffffff0d] text-[#aab2d8] border-[#ffffff1f] hover:bg-[#ffffff18]'
                    }`}
                  >
                    <span>{day}</span>
                  </button>
                );
              })}
            </div>

            {selectedDay && (
              <div className="mt-6 p-5 rounded-2xl bg-[#050818aa] border border-[#7896ff44]">
                <h4 className="text-[18px] font-black text-[#ffcb45] mb-1">
                  {dayDetails[selectedDay]?.title || `ቀን ${selectedDay}: የውጤት ማዕቀፍ እና ተግባር`}
                </h4>
                <p className="text-[15px] text-[#d6dcfa] mb-2">
                  {dayDetails[selectedDay]?.desc || `በዚህ ዕለት የቲክቶክ ገጽዎን የበለጠ ለማሳደግ እና የAI ቪዲዮዎችን በብቃት ለማምረት የሚረዱ ስልቶች ይተገበራሉ።`}
                </p>
                <div className="text-[13px] font-bold text-[#2ee59d] inline-flex items-center gap-1.5 bg-[#2ee59d1a] px-3 py-1 rounded-full">
                  ✓ ዋና ተግባር: {dayDetails[selectedDay]?.task || "የቪዲዮ ፕሮዳክሽን እና አልጎሪዝም ትንተና"}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4-Week Roadmap Breakdown */}
      <section className="sec py-12">
        <div className="wrap max-w-[1120px] mx-auto px-5">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="eyebrow text-[13px] font-extrabold tracking-[0.2em] uppercase text-[#27d7f0]">የጊዜ ሰሌዳ</span>
            <h2 className="text-[28px] md:text-[40px] font-black mt-2 mb-3">በ 4 ሳምንታት ውስጥ ምን ይማራሉ?</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { week: "ሳምንት 1", title: "ማዋቀር እና ኒች ምርጫ", desc: "የውጭ ሀገር አካውንት ማዘጋጀት፣ ኒች መምረጥ እና ፕሮፋይል ማቀናበር።", color: "#3b9dff" },
              { week: "ሳምንት 2", title: "የAI ቪዲዮ ፋብሪካ", desc: "በሰከንዶች ውስጥ በጅምላ ቪዲዮዎችን ማምረት እና ድምፅ ማቀናጀት።", color: "#8f5bff" },
              { week: "ሳምንት 3", title: "ቫይራል ሀክስ እና አልጎሪዝም", desc: "ቪዲዮዎችዎ ሚሊዮኖችን እንዲያዩ የማድረግ ሚስጥራዊ ስልቶች።", color: "#ff4fd0" },
              { week: "ሳምንት 4", title: "ሞንታይዜሽን እና ዶላር ገቢ", desc: "የገቢ ማስገኛ መንገዶችን ማገናኘት እና ዶላር መቀበል መጀመር።", color: "#ffcb45" }
            ].map((w, idx) => (
              <div key={idx} className="card p-6 rounded-[22px] border border-[#ffffff1f] bg-gradient-to-br from-[#ffffff16] to-[#ffffff08]">
                <span className="text-[13px] font-black uppercase tracking-wider text-[#27d7f0] mb-2 block">{w.week}</span>
                <h4 className="text-[18px] font-black text-white mb-2">{w.title}</h4>
                <p className="text-[15px] text-[#aab2d8] leading-relaxed">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who is this for? */}
      <section className="sec py-12">
        <div className="wrap max-w-[1120px] mx-auto px-5">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="eyebrow text-[13px] font-extrabold tracking-[0.2em] uppercase text-[#2ee59d]">ለማን የተዘጋጀ ነው?</span>
            <h2 className="text-[28px] md:text-[40px] font-black mt-2 mb-3">ይህ መጽሐፍ ማን ሊገዛው ይገባል?</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {[
              "ምንም ዓይነት የቪዲዮ ኤዲቲንግ ክህሎት የሌላቸው ጀማሪዎች",
              "ፊት ሳይታዩ ከቤት ሆበው በዶላር ገቢ መፍጠር የሚፈልጉ ሁሉ",
              "ተማሪዎች እና ሰራተኞች ተጨማሪ የኦንላይን ገቢ ምንጭ መፍጠር የሚሹ",
              "የዲጂታል ማርኬቲንግ እና የቲክቶክ ስልጣናትን በአጭር ጊዜ መማር የሚፈልጉ"
            ].map((who, i) => (
              <div key={i} className="card p-5 rounded-[16px] border border-[#ffffff1f] bg-[#ffffff0e] flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-[#2ee59d] text-[#052a1c] flex items-center justify-center font-black shrink-0 shadow-[0_0_14px_#2ee59d80]">
                  ✓
                </div>
                <span className="text-[16.5px] font-bold text-[#f1f3ff]">{who}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Card Section */}
      <section className="sec py-12" id="pricing">
        <div className="wrap max-w-[1120px] mx-auto px-5">
          <div className="price card max-w-[560px] mx-auto text-center p-8 md:p-10 rounded-[28px] border border-[#ffcb458c] bg-[radial-gradient(420px_260px_at_50%_0,#ffb42838,#ffb42800_70%),linear-gradient(#ffffff17,#ffffff08)] shadow-2xl relative overflow-hidden">
            
            <div className="absolute top-4 right-4 bg-[#ffcb45] text-[#1a1200] text-[12px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
              66% ቅናሽ (Limited Time)
            </div>

            <span className="text-[14px] font-extrabold text-[#ffcb45] tracking-[0.2em] uppercase block mb-2">EZANA SHOP VIP ACCESS</span>
            <h3 className="text-[22px] md:text-[26px] font-black text-white mb-4">ቲክቶክ አውቶሜሽን በ30 ቀናት ውስጥ (eBook)</h3>

            <div className="my-4">
              <span className="text-[#aab2d8] line-through text-[20px] mr-3">1,500 ብር</span>
              <div className="amt text-[64px] md:text-[84px] font-black text-white inline-flex items-baseline">
                499 <small className="text-[#ffe9a6] text-[22px] font-extrabold ml-2">ብር ብቻ</small>
              </div>
            </div>

            <p className="once text-[#aab2d8] text-[15px] mb-6">አንዴ ከፍለው ለዘላለም ይጠቀሙበት (Lifetime Access)</p>

            <ul className="text-left space-y-3 mb-8 max-w-[340px] mx-auto">
              <li className="flex items-center gap-3 text-[15.5px] font-bold text-[#e6eaff]">
                <Check className="w-5 h-5 text-[#2ee59d] shrink-0" /> መጽሐፉ (አማርኛ + English PDF)
              </li>
              <li className="flex items-center gap-3 text-[15.5px] font-bold text-[#e6eaff]">
                <Check className="w-5 h-5 text-[#2ee59d] shrink-0" /> 32+ AI Tools & 255+ Prompts
              </li>
              <li className="flex items-center gap-3 text-[15.5px] font-bold text-[#e6eaff]">
                <Check className="w-5 h-5 text-[#2ee59d] shrink-0" /> 100 Viral Hooks Templates
              </li>
              <li className="flex items-center gap-3 text-[15.5px] font-bold text-[#e6eaff]">
                <Check className="w-5 h-5 text-[#2ee59d] shrink-0" /> በTelegram ወዲያውኑ የሚደርስ
              </li>
            </ul>

            <button 
              onClick={handleBuyClick}
              className="btn w-full min-h-[62px] font-black text-[20px] text-[#1a1200] bg-gradient-to-b from-[#ffe88f] via-[#ffcb45] to-[#ff9a00] rounded-full py-4 flex items-center justify-center gap-3 shadow-[inset_0_0_0_1px_#ffffff59,0_10px_0_-4px_#b96a00,0_18px_44px_#ffa00080] cursor-pointer hover:translate-y-[-2px] transition-all"
            >
              <ShoppingCart className="w-6 h-6" />
              <span>አሁኑኑ ይግዙ (499 ብር)</span>
            </button>
          </div>
        </div>
      </section>

      {/* How to Buy Steps */}
      <section className="sec py-12">
        <div className="wrap max-w-[1120px] mx-auto px-5">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="eyebrow text-[13px] font-extrabold tracking-[0.2em] uppercase text-[#3b9dff]">ቀላል ሂደት</span>
            <h2 className="text-[28px] md:text-[40px] font-black mt-2 mb-3">እንዴት መግዛት እና ማግኘት ይችላሉ?</h2>
          </div>

          <div className="steps grid md:grid-cols-3 gap-4">
            {[
              { title: "1. 'አሁኑኑ ይግዙ' የሚለውን ይጫኑ", desc: "የክፍያ አማራጮችን ለማየት የግዢ ቁልፉን ይጫኑ።" },
              { title: "2. ክፍያ ይፈጽሙ", desc: "በ Telebirr፣ በ CBE (Commercial Bank) ወይም በ Chapa በኩል 499 ብር ያስተላልፉ።" },
              { title: "3. መጽሐፉን ወዲያውኑ ያውርዱ", desc: "ክፍያ ሲጠናቀቅ በሰከንዶች ውስጥ በቴሌግራም ወይም በኢሜል ይደርስዎታል።" }
            ].map((step, idx) => (
              <div key={idx} className="card p-6 pl-20 rounded-[18px] border border-[#ffffff1f] bg-[#ffffff0e] relative">
                <div className="absolute top-5 left-5 w-12 h-12 rounded-xl bg-gradient-to-br from-[#3b9dff] to-[#8f5bff] text-white flex items-center justify-center font-black text-[20px] shadow-lg">
                  {idx + 1}
                </div>
                <h4 className="text-[18px] font-black text-white mb-1.5">{step.title}</h4>
                <p className="text-[15px] text-[#aab2d8] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="sec py-12">
        <div className="wrap max-w-[1120px] mx-auto px-5">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="eyebrow text-[13px] font-extrabold tracking-[0.2em] uppercase text-[#ffcb45]">ጥያቄ እና መልስ</span>
            <h2 className="text-[28px] md:text-[40px] font-black mt-2 mb-3">ብዙ ጊዜ የሚጠየቁ ጥያቄዎች</h2>
          </div>

          <div className="faq max-w-3xl mx-auto space-y-3">
            {[
              {
                q: "ፊትዎን ወይም ድምጽዎን ማሳየት ግዴታ ነው?",
                a: "ፈጽሞ አያስፈልግም! መጽሐፉ ሙሉ በሙሉ የፊት ገጽታ ሳይታይ እና የራስን ድምጽ ሳይጠቀሙ (Faceless Automation) በ AI ቮልስኦቨር እና በቪዲዮ ክሊፖች ብቻ እንዴት ገቢ መፍጠር እንደሚችሉ ያስተምራል።"
              },
              {
                q: "ከኢትዮጵያ ሆኖ የውጭ ሀገር (US/UK) ቲክቶክ አካውንት መክፈት ይቻላል?",
                a: "አዎ፣ ፍጹም ይቻላል። በመጽሐፉ ውስጥ ያለ ምንም ችግር የውጭ ሀገር ሞቲኔትድ አካውንት እንዴት እንደሚከፈት እና ዶላር መቀበል እንደሚቻል በዝርዝር ተቀምጧል።"
              },
              {
                q: "ክፍያ ከፈጸምኩኝ በኋላ መጽሐፉን እንዴት እና በምን ያህል ጊዜ አገኛለሁ?",
                a: "ክፍያዎን እንዳረጋገጠን (በቴሌብር ወይም በባንክ) መጽሐፉ (PDF + Bonus Tools) ወዲያውኑ በቴሌግራም ወይም በኢሜል አድራሻዎ ይላክልዎታል።"
              },
              {
                q: "የቪዲዮ ኤዲቲንግ ወይም የኮምፒዩተር እውቀት ያስፈልገኛል?",
                a: "ምንም ዓይነትቅድመ እውቀት አያስፈልግም። ሁሉም መሳሪያዎች ቀላል (User-friendly) በመሆናቸው ከስልክዎ ወይም ከኮምፒዩተርዎ ሆኖ በቀላሉ መስራት ይችላሉ።"
              }
            ].map((faq, idx) => (
              <details key={idx} className="card border border-[#ffffff1f] bg-[#ffffff0e] rounded-2xl overflow-hidden group">
                <summary className="cursor-pointer font-black text-[16.5px] p-5 pr-12 list-none relative select-none">
                  {faq.q}
                  <span className="absolute top-1/2 right-5 -translate-y-1/2 text-[22px] text-[#ffcb45] font-black group-open:rotate-45 transition-transform">+</span>
                </summary>
                <div className="px-5 pb-5 text-[16px] text-[#d2d8f5] leading-relaxed">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="sec py-12">
        <div className="wrap max-w-[1120px] mx-auto px-5">
          <div className="final text-center bg-[radial-gradient(500px_300px_at_50%_0,#8f5bff73,#8f5bff00_70%),linear-gradient(#0e1440,#080c28)] border border-[#8ca0ff66] rounded-[28px] p-8 md:p-12 shadow-2xl relative overflow-hidden">
            <h2 className="text-[28px] md:text-[38px] font-black mb-3">ዛሬውኑ የቲክቶክ አውቶሜሽን ጉዞዎን ይጀምሩ!</h2>
            <p className="text-[#d2d8f5] max-w-xl mx-auto mb-8 text-[17px]">
              ጊዜውን አያባክኑ። በAI የተደገፈውን ይህንን ኃይለኛ መመሪያ በመግዛት የመጀመሪያውን የዶላር ገቢ ይገንቡ።
            </p>
            <button 
              onClick={handleBuyClick}
              className="btn w-full max-w-[420px] mx-auto min-h-[62px] font-black text-[20px] text-[#1a1200] bg-gradient-to-b from-[#ffe88f] via-[#ffcb45] to-[#ff9a00] rounded-full py-4 flex items-center justify-center gap-3 shadow-[inset_0_0_0_1px_#ffffff59,0_10px_0_-4px_#b96a00,0_18px_44px_#ffa00080] cursor-pointer hover:translate-y-[-2px] transition-all"
            >
              <ShoppingCart className="w-6 h-6" />
              <span>መጽሐፉን አሁን ይግዙ (499 ብር)</span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#ffffff1f] text-[#8f98c2] mt-12 py-8 text-center text-[13.5px] leading-relaxed">
        <div className="wrap max-w-[1120px] mx-auto px-5">
          <b className="text-[#ffcb45] tracking-[0.14em] font-extrabold text-[16px] block mb-2">EZANA SHOP</b>
          <p className="footer-disclaimer mb-3">ሁሉም መብቱ በህግ የተጠበቀ ነው። የተሻሻለ የዲጂታል ቢዝነስ እና የቲክቶክ አውቶሜሽን መመሪያ 2025/26።</p>
          <p>Contact Support / Telegram: <a href="https://t.me/" target="_blank" rel="noreferrer" className="text-[#dfe5ff] underline font-bold">@EzanaShopSupport</a></p>
        </div>
      </footer>

      {/* Sticky Bottom Bar on Mobile */}
      <div className="sticky show z-40 p-3.5 backdrop-blur-md bg-[#050818e6] border-t border-[#ffcb4566] flex items-center gap-3 fixed bottom-0 left-0 right-0 md:hidden">
        <div className="min-w-0 flex-1">
          <span className="text-[12px] text-[#aab2d8] block">ልዩ የቅናሽ ዋጋ</span>
          <b className="text-[20px] font-black text-white">499 ብር ብቻ</b>
        </div>
        <button 
          onClick={handleBuyClick}
          className="btn min-h-[50px] px-5 text-[17px] font-black text-[#1a1200] bg-gradient-to-b from-[#ffe88f] via-[#ffcb45] to-[#ff9a00] rounded-full shadow-[0_8px_24px_#ffa00073] cursor-pointer"
        >
          አሁኑኑ ይግዙ
        </button>
      </div>

      {/* Checkout Modal */}
      {checkoutModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="card w-full max-w-lg rounded-3xl border border-[#ffcb4566] bg-[#090e2b] p-6 md:p-8 relative shadow-2xl max-h-[90vh] overflow-y-auto">
            
            <button 
              onClick={() => setCheckoutModalOpen(false)}
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#ffffff14] flex items-center justify-center text-white hover:bg-[#ffffff28] cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-[12px] font-black text-[#ffcb45] tracking-[0.2em] uppercase block mb-1">SECURE CHECKOUT</span>
            <h3 className="text-[24px] font-black text-white mb-2">ቲክቶክ አውቶሜሽን በ30 ቀናት ውስጥ</h3>
            <p className="text-[15px] text-[#aab2d8] mb-6">ዋጋ: <b className="text-[#ffcb45] text-[18px]">499 ብር</b> (Instant PDF Delivery)</p>

            <div className="space-y-4 mb-6">
              <label className="block text-[14px] font-bold text-[#dfe5ff]">የክፍያ ዘዴ ይምረጡ (Select Payment Method):</label>
              
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'telebirr', name: 'Telebirr' },
                  { id: 'cbe', name: 'CBE Bank' },
                  { id: 'chapa', name: 'Chapa' }
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id as any)}
                    className={`p-3 rounded-xl font-bold text-[14px] border cursor-pointer transition-all ${
                      paymentMethod === m.id
                        ? 'bg-[#ffcb45] text-[#1a1200] border-transparent shadow-[0_0_15px_#ffcb4566]'
                        : 'bg-[#ffffff0e] text-[#dbe2ff] border-[#ffffff1f] hover:bg-[#ffffff18]'
                    }`}
                  >
                    {m.name}
                  </button>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-[#050818cc] border border-[#7896ff44] text-[14px] space-y-2">
                {paymentMethod === 'telebirr' && (
                  <>
                    <p className="font-bold text-[#ffcb45]">📱 በ Telebirr ለመክፈል:</p>
                    <p className="text-[#d2d8f5]">የሞባይል ቁጥር: <b className="text-white">0912345678</b> (Ezana Shop)</p>
                    <p className="text-[#d2d8f5]">መጠን: <b className="text-white">499.00 ETB</b></p>
                  </>
                )}
                {paymentMethod === 'cbe' && (
                  <>
                    <p className="font-bold text-[#ffcb45]">🏦 በንግድ ባንክ (CBE) ለመክፈል:</p>
                    <p className="text-[#d2d8f5]">የሂሳብ ቁጥር: <b className="text-white">1000123456789</b></p>
                    <p className="text-[#d2d8f5]">የሂሳብ ስም: <b className="text-white">Ezana Shop Digital</b></p>
                    <p className="text-[#d2d8f5]">መጠን: <b className="text-white">499.00 ETB</b></p>
                  </>
                )}
                {paymentMethod === 'chapa' && (
                  <>
                    <p className="font-bold text-[#ffcb45]">💳 በ Chapa (Card / Mobile Banking):</p>
                    <p className="text-[#d2d8f5]">ደህንነቱ የተጠበቀ የኦንላይን ከፍያ ሊንክ በቅርቡ ይከፈታል ወይም ከላይ ባሉት አማራጮች መክፈል ይችላሉ።</p>
                  </>
                )}
              </div>

              <div>
                <label className="block text-[14px] font-bold text-[#dfe5ff] mb-2">የቴሌግራም መለያዎ ወይም ስልክ ቁጥርዎ (ለመላኪያ):</label>
                <input 
                  type="text" 
                  placeholder="ምሳሌ: @username ወይም 09..." 
                  className="w-full bg-[#ffffff0e] border border-[#ffffff28] rounded-xl px-4 py-3 text-white placeholder-[#7e88b8] focus:outline-none focus:border-[#ffcb45]"
                />
              </div>
            </div>

            <button
              onClick={() => {
                alert("ክፍያዎ በመረጋገጥ ላይ ነው! የትዕዛዝ ቁጥርዎ #EZ-8849 ተመዝግቧል። መጽሐፉ በቅርቡ በቴሌግራም ይደርሶታል። እናመሰግናለን!");
                setCheckoutModalOpen(false);
              }}
              className="btn w-full min-h-[56px] font-black text-[18px] text-[#1a1200] bg-gradient-to-b from-[#ffe88f] via-[#ffcb45] to-[#ff9a00] rounded-full shadow-[0_10px_25px_#ff9a0066] cursor-pointer hover:translate-y-[-2px] transition-all"
            >
              ክፍያ ፈጽሜያለሁ (Confirm Payment)
            </button>
            
            <p className="text-center text-[12px] text-[#8f98c2] mt-4">
              ጥያቄ ካለዎት በ Telegram ያነጋግሩን: @EzanaShopSupport
            </p>
          </div>
        </div>
      )}

      {/* Cover Zoom Lightbox Modal */}
      {coverModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn" onClick={() => setCoverModalOpen(false)}>
          <div className="relative max-w-xl w-full p-3 bg-[#090e2b] rounded-3xl border border-[#ffcb4588] shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
            <button 
              onClick={() => setCoverModalOpen(false)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white hover:bg-black cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="text-center p-4 pb-2">
              <span className="text-[12px] font-extrabold text-[#ffcb45] tracking-[0.2em] uppercase">✨ 3D HANGING EBOOK PREVIEW</span>
              <h3 className="text-[22px] font-black text-white mt-1">ቲክቶክ አውቶሜሽን በ30 ቀናት ውስጥ</h3>
            </div>
            <div className="rounded-2xl overflow-hidden max-h-[70vh] flex items-center justify-center bg-black p-2">
              <img 
                src="/assets/aistudio/Gemini_Generated_Image_ve1tb5ve1tb5ve1t_3fa062e3.jpeg" 
                alt="Zoomed eBook Cover" 
                className="max-h-[65vh] w-auto object-contain rounded-xl shadow-2xl"
              />
            </div>
            <div className="p-4 text-center">
              <button 
                onClick={() => { setCoverModalOpen(false); handleBuyClick(); }}
                className="btn w-full min-h-[52px] font-black text-[18px] text-[#1a1200] bg-gradient-to-b from-[#ffe88f] via-[#ffcb45] to-[#ff9a00] rounded-full shadow-[0_10px_25px_#ff9a0066] cursor-pointer"
              >
                መጽሐፉን አሁን ይግዙ (499 ብር)
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
