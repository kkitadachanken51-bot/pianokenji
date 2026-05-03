/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent, ChangeEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Music, 
  Heart, 
  Star, 
  MapPin, 
  Phone, 
  Mail, 
  ChevronRight, 
  ChevronLeft,
  CheckCircle2, 
  MessageCircle,
  Clock,
  User,
  Instagram,
  Facebook,
  Send,
  Calendar,
  Plus,
  Minus
} from "lucide-react";

export default function App() {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    childName: "",
    childAge: "",
    preferredDate: "",
    preferredTime: "",
    parentName: "",
    email: "",
    phone: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateStep = (currentStep: number) => {
    const newErrors: Record<string, string> = {};
    if (currentStep === 1) {
      if (!formData.childName) newErrors.childName = "お子様のお名前を入力してください";
      if (!formData.childAge) newErrors.childAge = "お子様の年齢を選択してください";
    } else if (currentStep === 2) {
      if (!formData.preferredDate) newErrors.preferredDate = "ご希望の日付を選択してください";
      if (!formData.preferredTime) newErrors.preferredTime = "ご希望の時間帯を選択してください";
    } else if (currentStep === 3) {
      if (!formData.parentName) newErrors.parentName = "保護者様のお名前を入力してください";
      if (!formData.email) newErrors.email = "メールアドレスを入力してください";
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "有効なメールアドレスを入力してください";
      if (!formData.phone) newErrors.phone = "電話番号を入力してください";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (validateStep(3)) {
      setIsSubmitting(true);
      try {
        const response = await fetch("/api/send-email", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });

        const result = await response.json();
        if (result.success) {
          setIsSubmitted(true);
        } else {
          alert("送信に失敗しました。もう一度お試しいただくか、お電話にてご連絡ください。");
        }
      } catch (error) {
        console.error("Submission error:", error);
        alert("通信エラーが発生しました。");
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const stagger = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { staggerChildren: 0.1 }
  };

  return (
    <div className="min-h-screen bg-bg-main selection:bg-brand-primary selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-brand-cream">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center text-white shadow-md">
              <Music size={22} strokeWidth={2.5} />
            </div>
            <span className="font-display text-xl font-bold tracking-tight text-brand-secondary">メロディ・キッズ</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-text-main/80">
            <a href="#about" className="hover:text-brand-primary transition-colors">教室について</a>
            <a href="#courses" className="hover:text-brand-primary transition-colors">コース紹介</a>
            <a href="#pricing" className="hover:text-brand-primary transition-colors">料金</a>
            <a href="#faq" className="hover:text-brand-primary transition-colors">Q&A</a>
            <a href="#contact" className="bg-brand-secondary hover:bg-brand-secondary/90 text-white px-6 py-2.5 rounded-full transition-all hover:scale-105 active:scale-95 shadow-md">体験レッスン予約</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <div className="inline-block bg-brand-cream text-brand-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              Welcome to Melody Kids!
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] mb-8 text-text-main">
              音楽が、<br />
              もっと<span className="text-brand-accent">たのしくなる。</span>
            </h1>
            <p className="text-lg text-text-main/70 mb-10 leading-relaxed max-w-lg">
              メロディ・キッズは、お子様の個性をキラリと輝かせるピアノ教室です。
              「できた！」の笑顔を大切に、あそびを取り入れたレッスンで豊かな心を育てます。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button className="bg-brand-primary text-white px-8 py-4 rounded-full text-lg font-bold shadow-lg shadow-brand-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2">
                無料体験レッスンに申し込む
                <ChevronRight size={20} />
              </button>
              <button className="border-2 border-brand-cream hover:border-brand-primary text-text-main hover:text-brand-primary px-8 py-4 rounded-full text-lg font-bold transition-all flex items-center justify-center gap-2">
                教室の雰囲気を知る
              </button>
            </div>
            <div className="flex gap-6">
              <div className="flex items-center gap-2 text-sm text-brand-secondary font-bold">
                <span className="w-3 h-3 bg-brand-secondary rounded-full"></span>
                個別指導
              </div>
              <div className="flex items-center gap-2 text-sm text-brand-accent font-bold">
                <span className="w-3 h-3 bg-brand-accent rounded-full"></span>
                3歳からOK
              </div>
              <div className="flex items-center gap-2 text-sm text-brand-warm font-bold">
                <span className="w-3 h-3 bg-brand-warm rounded-full"></span>
                手ぶらで体験
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative flex items-center justify-center py-12"
          >
            <div className="absolute w-full aspect-square bg-brand-warm rounded-[60px] rotate-6 max-w-[440px]" />
            <div className="relative w-full aspect-square bg-white border-4 border-brand-accent rounded-[60px] -rotate-3 overflow-hidden shadow-2xl max-w-[440px]">
              <img 
                src="https://images.unsplash.com/photo-1552422535-c45813c61732?q=80&w=2070&auto=format&fit=crop" 
                alt="Piano lesson" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Review Badge */}
            <div className="absolute -bottom-2 -left-4 bg-white p-6 rounded-[32px] shadow-xl border border-brand-accent max-w-[220px] hidden sm:block">
              <div className="flex gap-1 mb-2">
                {[1,2,3,4,5].map(i => <Star key={i} size={14} className="fill-brand-earth text-brand-earth" />)}
              </div>
              <p className="text-sm font-bold text-text-main leading-tight tracking-tight italic">「先生が優しくて、毎週のレッスンが楽しみです！」</p>
              <span className="text-xs text-brand-secondary font-bold mt-2 block">— 小学2年生 Mちゃん</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Concept Section */}
      <section id="about" className="py-24 bg-dot-pattern">
        <div className="max-w-7xl mx-auto px-4 text-center mb-16">
          <motion.div {...fadeIn}>
            <h2 className="text-4xl font-extrabold mb-6 text-brand-deep">ことりピアノ教室の3つのこだわり</h2>
            <div className="w-16 h-1.5 bg-brand-primary mx-auto rounded-full" />
          </motion.div>
        </div>
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
          {[
            { id: "01", title: "褒めて伸びるレッスン", desc: "自信を育てる対話型の指導で、自分からピアノに向かう習慣を楽しく作ります。", icon: Heart, color: "text-brand-earth", bg: "bg-brand-cream" },
            { id: "02", title: "五感を刺激する教材", desc: "カラフルな教材やリズムカードを使い、理論も遊び感覚で自然に身につきます。", icon: Music, color: "text-brand-primary", bg: "bg-brand-accent" },
            { id: "03", title: "安心の振替制度", desc: "急な体調不良や学校行事でも安心。柔軟なスケジュール調整が可能です。", icon: Star, color: "text-brand-deep", bg: "bg-brand-warm" },
          ].map((feature, i) => (
            <motion.div 
              key={i}
              {...fadeIn}
              className="bg-white p-8 rounded-[32px] border border-brand-accent flex flex-col gap-6 hover:shadow-lg transition-all shadow-sm"
            >
              <div className="flex justify-between items-start">
                <div className={`w-12 h-12 ${feature.bg} rounded-2xl flex-shrink-0 flex items-center justify-center font-bold ${feature.color}`}>
                  {feature.id}
                </div>
                <feature.icon className={`${feature.color} opacity-30`} size={32} />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-3">{feature.title}</h4>
                <p className="text-sm text-text-main/70 leading-relaxed">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-24 bg-brand-accent/20">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeIn}>
            <h2 className="text-4xl font-extrabold mb-8 text-brand-deep">お子様の成長に合わせたコース</h2>
            <div className="space-y-6">
              {[
                { title: "はじめてピアノ（3歳〜）", desc: "リトミックを中心に、音楽の楽しさを全身で感じます。", color: "bg-brand-primary" },
                { title: "ジュニアコース（小学生）", desc: "基礎から応用まで、好きな曲も楽しみながら学びます。", color: "bg-brand-secondary" },
                { title: "アドバンスコース（中学生〜）", desc: "表現力を深め、コンクールや試験にも挑戦できる力を養います。", color: "bg-brand-earth" },
              ].map((item, i) => (
                <div key={i} className="flex gap-6 items-start">
                  <div className={`w-10 h-10 shrink-0 rounded-full ${item.color} flex items-center justify-center text-white shadow-sm`}>
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">{item.title}</h4>
                    <p className="text-text-main/70">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-10 bg-brand-primary text-white px-8 py-4 rounded-full font-bold hover:bg-brand-deep transition-colors flex items-center gap-2 shadow-md">
              料金プランを見る
               <ChevronRight size={20} />
            </button>
          </motion.div>
          <motion.div 
            {...fadeIn}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4 pt-12">
              <img src="https://images.unsplash.com/photo-1560298803-1d998f6b5249?q=80&w=1000&auto=format&fit=crop" className="rounded-[40px] w-full h-[250px] object-cover border-4 border-white shadow-lg" alt="Course 1" referrerPolicy="no-referrer" />
              <img src="https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?q=80&w=1000&auto=format&fit=crop" className="rounded-[40px] w-full h-[180px] object-cover border-4 border-white shadow-lg" alt="Course 2" referrerPolicy="no-referrer" />
            </div>
            <div className="space-y-4">
              <img src="https://images.unsplash.com/photo-1543329105-021160350d24?q=80&w=1000&auto=format&fit=crop" className="rounded-[40px] w-full h-[180px] object-cover border-4 border-white shadow-lg" alt="Course 3" referrerPolicy="no-referrer" />
              <img src="https://images.unsplash.com/photo-1517230807284-4eeed8e81bd8?q=80&w=1000&auto=format&fit=crop" className="rounded-[40px] w-full h-[250px] object-cover border-4 border-white shadow-lg" alt="Course 4" referrerPolicy="no-referrer" />
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <motion.div {...fadeIn}>
              <h2 className="text-4xl font-extrabold mb-6 text-brand-deep">料金プラン</h2>
              <p className="text-text-main/60 max-w-2xl mx-auto">
                お子様の習熟度や目的に合わせたシンプルな料金体系です。<br className="hidden sm:block" />
                入会金 ¥5,000（体験当日入会で半額キャンペーン実施中！）
              </p>
            </motion.div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: "はじめてコース", 
                age: "3歳〜5歳", 
                price: "8,000", 
                details: "30分 × 年間42回", 
                features: ["リトミック中心", "音感トレーニング", "教材費込み（初回）"],
                bg: "bg-brand-cream/30",
                border: "border-brand-accent"
              },
              { 
                title: "ジュニアコース", 
                age: "小学生", 
                price: "10,000", 
                details: "45分 × 年間42回", 
                features: ["基礎テクニック", "好きな曲に挑戦", "発表会参加資格"],
                bg: "bg-brand-accent/20",
                border: "border-brand-primary/20",
                popular: true
              },
              { 
                title: "アドバンスコース", 
                age: "中学生以上", 
                price: "12,000", 
                details: "60分 × 年間42回", 
                features: ["本格的な表現力", "音楽理論・楽典", "コンクール対応"],
                bg: "bg-brand-warm/20",
                border: "border-brand-warm" 
              },
            ].map((plan, i) => (
              <motion.div 
                key={i}
                {...fadeIn}
                className={`relative p-8 rounded-[40px] border-2 shadow-sm flex flex-col ${plan.border} ${plan.bg} transition-transform hover:-translate-y-2`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-primary text-white px-4 py-1 rounded-full text-xs font-bold">
                    一番人気
                  </div>
                )}
                <div className="mb-8">
                  <h3 className="text-2xl font-bold mb-1">{plan.title}</h3>
                  <p className="text-brand-earth text-sm font-bold">{plan.age}</p>
                </div>
                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-brand-deep">¥{plan.price}</span>
                    <span className="text-text-main/60 text-sm font-medium">/ 月（税込）</span>
                  </div>
                  <p className="text-text-main/40 text-xs mt-2">{plan.details}</p>
                </div>
                <ul className="space-y-4 mb-10 flex-1">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm text-text-main/80">
                      <CheckCircle2 size={18} className="text-brand-primary shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a href="#contact" className="block text-center py-4 rounded-2xl bg-white border border-brand-accent font-bold text-brand-deep hover:bg-brand-primary hover:text-white hover:border-brand-primary transition-all">
                  詳しく見る
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Teacher Section */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="bg-brand-cream/50 rounded-[60px] p-10 md:p-16 flex flex-col lg:flex-row gap-12 items-center border border-brand-accent">
          <div className="relative w-64 h-64 md:w-80 md:h-80 shrink-0">
             <div className="absolute inset-0 bg-brand-warm rounded-[50px] rotate-6" />
             <div className="absolute inset-0 bg-white border-4 border-brand-accent rounded-[50px] overflow-hidden -rotate-2">
                <img src="https://images.unsplash.com/photo-1544717297-fa95b3d75037?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover" alt="Teacher" referrerPolicy="no-referrer" />
             </div>
          </div>
          <motion.div {...fadeIn} className="flex-1">
            <span className="text-brand-earth font-bold uppercase tracking-widest text-sm mb-4 block">Instructor</span>
            <h2 className="text-4xl font-extrabold mb-6 italic text-brand-deep">「豊かな感性が、一生の宝物になりますように」</h2>
            <div className="mb-6">
              <h4 className="text-2xl font-bold">佐藤 まいこ</h4>
              <p className="text-brand-secondary font-bold">武蔵野音楽大学卒 / 講師指導歴15年 / リトミック研究センター認定講師</p>
            </div>
            <p className="text-text-main/80 mb-8 leading-relaxed max-w-xl">
              二人の子どもの母親でもあります。親御さんの悩みにも寄り添いながら、一人一人のお子様の持つ『個性』を大切に育てていきたいと思っています。
              「ピアノって楽しい！」そのピュアな気持ちを、音楽で一生寄り添える強さに変えていきます。
            </p>
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md cursor-pointer hover:scale-110 transition-transform">
                <Instagram size={20} className="text-brand-earth" />
              </div>
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md cursor-pointer hover:scale-110 transition-transform">
                <MessageCircle size={20} className="text-brand-primary" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-16">
            <motion.div {...fadeIn}>
              <h2 className="text-4xl font-extrabold mb-6 text-brand-deep">よくあるご質問</h2>
              <div className="w-16 h-1.5 bg-brand-primary mx-auto rounded-full" />
            </motion.div>
          </div>
          
          <div className="space-y-4">
            {[
              { 
                q: "ピアノを持っていなくても始められますか？", 
                a: "はい、大丈夫です。最初はキーボードや電子ピアノでも練習を始められます。上達に合わせて、将来的にアコースティックピアノをご検討される際のアドバイスも承っております。" 
              },
              { 
                q: "何歳から習うのがベストですか？", 
                a: "当教室では3歳から受け付けております。耳の力が最も発達する幼児期に、リトミックやソルフェージュを通じて音楽の基礎を楽しく身につけることは非常に効果的です。" 
              },
              { 
                q: "下の子を連れて行ってもいいですか？", 
                a: "もちろんです！教室内にはおもちゃや絵本のあるキッズスペースもございますので、小さなお子様連れでも安心してお越しください。" 
              },
              { 
                q: "振替レッスンはありますか？", 
                a: "はい。学校行事や急な体調不良などの場合、前日までにご連絡いただければ、月に1回まで無料で振替レッスンを行っております。" 
              },
              { 
                q: "保護者の付き添いは必要ですか？", 
                a: "未就学児のお子様の場合は、慣れるまで付き添いをお願いしております。小学生以上のお子様は、お一人で受講されるケースがほとんどです。" 
              }
            ].map((item, i) => (
              <motion.div 
                key={i} 
                initial={false}
                className="border border-brand-accent rounded-[32px] overflow-hidden"
              >
                <button 
                  className="w-full px-8 py-6 text-left flex justify-between items-center bg-bg-main hover:bg-brand-cream/20 transition-colors group"
                  onClick={() => {
                    const el = document.getElementById(`faq-a-${i}`);
                    const iconPlus = document.getElementById(`faq-icon-plus-${i}`);
                    const iconMinus = document.getElementById(`faq-icon-minus-${i}`);
                    if (el) {
                      el.classList.toggle('hidden');
                      iconPlus?.classList.toggle('hidden');
                      iconMinus?.classList.toggle('hidden');
                    }
                  }}
                >
                  <span className="font-bold text-text-main pr-4 group-hover:text-brand-primary transition-colors">Q. {item.q}</span>
                  <div className="shrink-0 text-brand-primary">
                    <Plus id={`faq-icon-plus-${i}`} size={20} />
                    <Minus id={`faq-icon-minus-${i}`} size={20} className="hidden" />
                  </div>
                </button>
                <div id={`faq-a-${i}`} className="hidden px-8 py-6 bg-white border-t border-brand-accent">
                  <p className="text-sm text-text-main/70 leading-relaxed">
                    {item.a}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner & Multi-step Form */}
      <section id="contact" className="py-24 px-4 bg-dot-pattern">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto bg-brand-deep rounded-[60px] p-8 md:p-16 text-white relative overflow-hidden shadow-2xl transition-all duration-500"
        >
          {/* Decorative shapes */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-brand-primary/10 blur-3xl opacity-50 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-brand-accent/10 blur-3xl opacity-50 pointer-events-none" />

          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="text-center mb-12 relative z-10">
                  <h2 className="text-3xl md:text-5xl font-extrabold mb-6">無料体験レッスン予約</h2>
                  <p className="text-brand-secondary text-lg max-w-2xl mx-auto leading-relaxed">
                    現在のステップ：{step} / 3
                  </p>
                  
                  {/* Progress Bar */}
                  <div className="flex gap-2 max-w-xs mx-auto mt-6">
                    {[1, 2, 3].map((s) => (
                      <div 
                        key={s} 
                        className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${step >= s ? 'bg-brand-primary' : 'bg-white/20'}`}
                      />
                    ))}
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="relative z-10 max-w-xl mx-auto">
                  <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-6"
                      >
                        <div>
                          <label className="block text-sm font-bold mb-2 text-brand-accent">お子様のお名前</label>
                          <input
                            type="text"
                            name="childName"
                            value={formData.childName}
                            onChange={handleChange}
                            placeholder="例：山田 太郎"
                            className={`w-full bg-white/10 border ${errors.childName ? 'border-red-400' : 'border-white/20'} rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-primary transition-colors text-white placeholder:text-white/30`}
                          />
                          {errors.childName && <p className="text-red-400 text-xs mt-2 ml-1">{errors.childName}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-bold mb-2 text-brand-accent">お子様の年齢</label>
                          <select
                            name="childAge"
                            value={formData.childAge}
                            onChange={handleChange}
                            className={`w-full bg-white/10 border ${errors.childAge ? 'border-red-400' : 'border-white/20'} rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-primary transition-colors text-white appearance-none cursor-pointer`}
                          >
                            <option value="" className="text-gray-900">選択してください</option>
                            <option value="3" className="text-gray-900">3歳</option>
                            <option value="4" className="text-gray-900">4歳</option>
                            <option value="5" className="text-gray-900">5歳</option>
                            <option value="6" className="text-gray-900">6歳（年長）</option>
                            <option value="elementary_low" className="text-gray-900">小学生（低学年）</option>
                            <option value="elementary_high" className="text-gray-900">小学生（高学年）</option>
                            <option value="junior_high" className="text-gray-900">中学生以上</option>
                          </select>
                          {errors.childAge && <p className="text-red-400 text-xs mt-2 ml-1">{errors.childAge}</p>}
                        </div>
                        <button
                          type="button"
                          onClick={handleNext}
                          className="w-full bg-brand-primary text-white py-5 rounded-full text-xl font-bold hover:bg-white hover:text-brand-deep transition-all shadow-xl active:scale-95"
                        >
                          次へ進む
                        </button>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-6"
                      >
                        <div>
                          <label className="block text-sm font-bold mb-2 text-brand-accent">ご希望の日付</label>
                          <div className="relative">
                            <Calendar className="absolute left-6 top-1/2 -translate-y-1/2 text-white/50" size={20} />
                            <input
                              type="date"
                              name="preferredDate"
                              value={formData.preferredDate}
                              onChange={handleChange}
                              className={`w-full bg-white/10 border ${errors.preferredDate ? 'border-red-400' : 'border-white/20'} rounded-2xl pl-14 pr-6 py-4 focus:outline-none focus:border-brand-primary transition-colors text-white [color-scheme:dark]`}
                            />
                          </div>
                          {errors.preferredDate && <p className="text-red-400 text-xs mt-2 ml-1">{errors.preferredDate}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-bold mb-2 text-brand-accent">ご希望の時間帯</label>
                          <div className="grid grid-cols-2 gap-3">
                            {["午前 (10:00-12:00)", "昼 (12:00-15:00)", "夕方 (15:00-18:00)", "夜 (18:00-20:00)"].map((time) => (
                              <label key={time} className={`cursor-pointer rounded-2xl border p-4 text-center transition-all ${formData.preferredTime === time ? 'bg-brand-primary border-brand-primary' : 'bg-white/5 border-white/20 hover:border-white/50'}`}>
                                <input
                                  type="radio"
                                  name="preferredTime"
                                  value={time}
                                  checked={formData.preferredTime === time}
                                  onChange={handleChange}
                                  className="hidden"
                                />
                                <span className="text-sm font-medium">{time}</span>
                              </label>
                            ))}
                          </div>
                          {errors.preferredTime && <p className="text-red-400 text-xs mt-2 ml-1">{errors.preferredTime}</p>}
                        </div>
                        <div className="flex gap-4">
                          <button
                            type="button"
                            onClick={handleBack}
                            className="flex-1 border-2 border-white/20 py-5 rounded-full text-lg font-bold hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                          >
                            <ChevronLeft size={20} /> 戻る
                          </button>
                          <button
                            type="button"
                            onClick={handleNext}
                            className="flex-[2] bg-brand-primary text-white py-5 rounded-full text-lg font-bold hover:bg-white hover:text-brand-deep transition-all shadow-xl active:scale-95"
                          >
                            次へ進む
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div
                        key="step3"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-6"
                      >
                        <div>
                          <label className="block text-sm font-bold mb-2 text-brand-accent">保護者様のお名前</label>
                          <input
                            type="text"
                            name="parentName"
                            value={formData.parentName}
                            onChange={handleChange}
                            placeholder="例：山田 ピアノ"
                            className={`w-full bg-white/10 border ${errors.parentName ? 'border-red-400' : 'border-white/20'} rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-primary transition-colors text-white placeholder:text-white/30`}
                          />
                          {errors.parentName && <p className="text-red-400 text-xs mt-2 ml-1">{errors.parentName}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-bold mb-2 text-brand-accent">メールアドレス</label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="example@mail.com"
                            className={`w-full bg-white/10 border ${errors.email ? 'border-red-400' : 'border-white/20'} rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-primary transition-colors text-white placeholder:text-white/30`}
                          />
                          {errors.email && <p className="text-red-400 text-xs mt-2 ml-1">{errors.email}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-bold mb-2 text-brand-accent">電話番号</label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="090-0000-0000"
                            className={`w-full bg-white/10 border ${errors.phone ? 'border-red-400' : 'border-white/20'} rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-primary transition-colors text-white placeholder:text-white/30`}
                          />
                          {errors.phone && <p className="text-red-400 text-xs mt-2 ml-1">{errors.phone}</p>}
                        </div>
                        <div className="flex gap-4">
                          <button
                            type="button"
                            onClick={handleBack}
                            className="flex-1 border-2 border-white/20 py-5 rounded-full text-lg font-bold hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                          >
                            <ChevronLeft size={20} /> 戻る
                          </button>
                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`flex-[2] bg-brand-primary text-white py-5 rounded-full text-lg font-bold hover:bg-white hover:text-brand-deep transition-all shadow-xl active:scale-95 flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                          >
                            {isSubmitting ? "送信中..." : "送信する"} <Send size={20} className={isSubmitting ? "animate-pulse" : ""} />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 relative z-10"
              >
                <div className="w-24 h-24 bg-brand-primary rounded-full flex items-center justify-center text-white mx-auto mb-8 shadow-lg shadow-brand-primary/20">
                  <CheckCircle2 size={48} />
                </div>
                <h2 className="text-4xl font-extrabold mb-6">予約を受け付けました！</h2>
                <p className="text-brand-secondary text-lg max-w-lg mx-auto leading-relaxed mb-8">
                  お申し込みありがとうございます。24時間以内に、担当講師よりメールまたはお電話にて日程調整のご連絡をさせていただきます。
                </p>
                <button 
                  onClick={() => {
                    setIsSubmitted(false);
                    setStep(1);
                    setFormData({
                      childName: "",
                      childAge: "",
                      preferredDate: "",
                      preferredTime: "",
                      parentName: "",
                      email: "",
                      phone: "",
                    });
                  }}
                  className="bg-white text-brand-deep px-10 py-4 rounded-full font-bold hover:bg-brand-accent transition-all"
                >
                  トップに戻る
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <div className="max-w-4xl mx-auto mt-16 flex flex-col md:flex-row items-center justify-center gap-8 text-text-main/60">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md">
              <Phone size={24} className="text-brand-primary" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider">お電話でのお問い合わせ</p>
              <p className="text-xl font-extrabold text-brand-deep">03-1234-5678</p>
            </div>
          </div>
          <div className="w-px h-12 bg-brand-accent hidden md:block" />
          <p className="text-sm italic">「まずは話を聞いてみたい」という方もお気軽にどうぞ。</p>
        </div>
      </section>

      {/* Access & Info */}
      <section id="access" className="py-24 bg-brand-cream/20">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16">
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl font-extrabold mb-10 text-brand-deep">教室情報・アクセス</h2>
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
              <div className="flex gap-4">
                <MapPin className="text-brand-primary shrink-0" size={24} />
                <div>
                  <h4 className="font-bold mb-2">所在地</h4>
                  <p className="text-sm text-text-main/80 leading-relaxed">東京都音楽区メロディ1-2-3<br />メロディビル 201号室</p>
                  <p className="text-[10px] text-brand-earth font-bold mt-2">〇〇駅から徒歩5分</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock className="text-brand-primary shrink-0" size={24} />
                <div>
                  <h4 className="font-bold mb-2">開講時間</h4>
                  <p className="text-sm text-text-main/80">月曜日〜土曜日<br />10:00 - 19:00</p>
                  <p className="text-[10px] text-brand-earth font-bold mt-2">※日・祝日はお休み</p>
                </div>
              </div>
              <div className="flex gap-4">
                <MessageCircle className="text-brand-primary shrink-0" size={24} />
                <div>
                  <h4 className="font-bold mb-2">公式LINE</h4>
                  <p className="text-sm text-text-main/80 mb-3">お気軽にご相談ください</p>
                  <button className="bg-[#06C755] text-white px-5 py-2 rounded-xl font-bold text-[10px] uppercase tracking-wider shadow-sm hover:scale-105 transition-transform">LINE友だち追加</button>
                </div>
              </div>
            </div>
          </div>
          <div className="rounded-[48px] overflow-hidden shadow-2xl border-4 border-white h-[450px] relative">
               <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover opacity-40 grayscale" alt="Map" referrerPolicy="no-referrer" />
               <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-bg-main/20">
                 <div className="w-20 h-20 bg-brand-primary rounded-full flex items-center justify-center text-white mb-6 animate-bounce">
                    <MapPin size={36} />
                 </div>
                 <p className="text-2xl font-extrabold text-brand-deep mb-2">ここに地図が表示されます</p>
                 <p className="text-text-main/60 bg-white/80 px-4 py-2 rounded-full text-sm font-medium">東京都音楽区メロディ1-2-3</p>
               </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-deep text-brand-secondary/40">
        <div className="max-w-7xl mx-auto px-12 py-8 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] sm:text-xs">
          <div className="flex flex-wrap gap-x-8 gap-y-3 justify-center md:justify-start font-medium text-brand-secondary/80">
            <span className="flex items-center gap-1.5"><MapPin size={12} /> 〒123-4567 東京都世田谷区メロディ1-2-3</span>
            <span className="flex items-center gap-1.5"><Phone size={12} /> 03-1234-5678</span>
            <span className="flex items-center gap-1.5"><Clock size={12} /> 受付: 10:00〜19:00</span>
          </div>
          <div className="flex gap-8 font-bold text-brand-secondary">
            <span className="cursor-pointer hover:text-white transition-colors">Instagram</span>
            <span className="cursor-pointer hover:text-white transition-colors">Facebook</span>
            <span className="cursor-pointer hover:text-white transition-colors">利用規約</span>
          </div>
        </div>
        <div className="border-t border-white/5 py-8 px-12 flex flex-col md:flex-row justify-between items-center gap-6">
           <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center text-white">
              <Music size={18} />
            </div>
            <span className="font-display font-bold text-xl text-white tracking-tight">メロディ・キッズ</span>
          </div>
          <p className="text-[10px] text-white/20 tracking-widest font-medium uppercase">© 2026 Melody Kids Piano School. Joyful music for everyone.</p>
        </div>
      </footer>
    </div>
  );
}

