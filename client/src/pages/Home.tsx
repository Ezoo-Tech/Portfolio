import { Navbar } from "@/components/Navbar";
import { ServiceCard } from "@/components/ServiceCard";
import { ContactForm } from "@/components/ContactForm";
import { motion } from "framer-motion";
import { 
  Code2, 
  Palette, 
  UtensilsCrossed, 
  ArrowDown, 
  Mail, 
  Phone, 
  Globe, 
  CheckCircle2, 
  Monitor,
  Smartphone,
  ExternalLink
} from "lucide-react";

export default function Home() {
  const projects = [
    {
      title: "متجر إلكتروني متكامل",
      description: "نظام تجارة إلكترونية متطور مع لوحة تحكم وإدارة مخزون.",
      category: "برمجة خاصة",
      icon: <Globe className="w-10 h-10 text-primary" />,
      delay: 0.1
    },
    {
      title: "موقع شركة استشارية",
      description: "تصميم عصري باستخدام ووردبريس مع تحسين كامل لمحركات البحث.",
      category: "ووردبريس",
      icon: <Monitor className="w-10 h-10 text-primary" />,
      delay: 0.2
    },
    {
      title: "منيو مطعم فخم",
      description: "قائمة طعام رقمية تفاعلية مع نظام QR Code متطور.",
      category: "منيو رقمي",
      icon: <UtensilsCrossed className="w-10 h-10 text-primary" />,
      delay: 0.3
    }
  ];

  return (
    <div className="min-h-screen bg-background selection:bg-primary/30">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px]" />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 mb-8"
            >
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
              </span>
              <span className="text-sm font-semibold">متاح للعمل الحر</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-8"
            >
              أحول أفكارك إلى
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-cyan-300">
                واقع رقمي مبهر
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-muted-foreground max-w-2xl leading-relaxed mb-10"
            >
              أنا عبدالعزيز الإمام، مطور ويب متخصص في بناء تجارب رقمية استثنائية. أجمع بين التصميم الإبداعي والأداء العالي لتقديم حلول تليق بعلامتك التجارية.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <a
                href="#contact"
                className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold text-lg hover:bg-primary/90 transition-all shadow-xl shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-1"
              >
                تواصل معي الآن
              </a>
              <a
                href="#services"
                className="px-8 py-4 rounded-full bg-card border border-white/10 text-foreground font-bold text-lg hover:bg-white/5 transition-all hover:-translate-y-1"
              >
                استكشف خدماتي
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-background/50 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">خدماتي الاحترافية</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              أقدم مجموعة متكاملة من الخدمات التقنية لتلبية احتياجات عملك بدقة واحترافية.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard
              title="تطوير برمجة خاصة"
              description="بناء مواقع ويب متكاملة من الصفر باستخدام أحدث التقنيات (HTML, CSS, JS) لضمان السرعة، الأمان، والتخصيص الكامل."
              icon={Code2}
              delay={0.1}
            />
            <ServiceCard
              title="تصميم ووردبريس"
              description="تصميم وتطوير قوالب ووردبريس احترافية وسهلة الإدارة، متوافقة مع جميع الأجهزة ومحركات البحث."
              icon={Globe}
              delay={0.2}
            />
            <ServiceCard
              title="منيو رقمي للمطاعم"
              description="تصميم قوائم طعام رقمية (QR Code) تفاعلية وجذابة للمطاعم والكافيهات لتسهيل تجربة الطلب للعملاء."
              icon={UtensilsCrossed}
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="works" className="py-24 bg-background relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">معرض أعمالي</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              نماذج من المشاريع التي قمت بتنفيذها مؤخراً لعملائي المتميزين.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: project.delay }}
                className="group p-6 rounded-2xl bg-card border border-white/5 hover:border-primary/50 transition-all hover:-translate-y-2"
              >
                <div className="mb-6 rounded-xl bg-primary/10 p-4 w-fit group-hover:bg-primary/20 transition-colors">
                  {project.icon}
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-bold text-primary px-2 py-1 rounded-full bg-primary/10">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
                <button className="flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all">
                  عرض المشروع <ExternalLink className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 md:order-1 relative"
            >
              {/* Decorative Image Placeholder */}
              <div className="relative aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20 border border-white/10 backdrop-blur-sm p-8 flex items-center justify-center">
                <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px]" />
                <Code2 className="w-48 h-48 text-primary/50" />
                <div className="absolute bottom-6 right-6 bg-card/80 backdrop-blur-md p-4 rounded-xl border border-white/10 shadow-xl max-w-[200px]">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span className="font-bold">جودة عالية</span>
                  </div>
                  <p className="text-xs text-muted-foreground">التزام تام بمعايير الكود النظيف والأداء السريع.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 md:order-2"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6">لماذا تختار العمل معي؟</h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                في عالم يتسارع فيه التطور الرقمي، تحتاج إلى شريك تقني يفهم رؤيتك ويحولها إلى واقع. 
                أتميز بالدقة في التنفيذ، والالتزام بالمواعيد، والشغف بتقديم أفضل تجربة مستخدم ممكنة.
              </p>
              
              <div className="space-y-4">
                {[
                  "تصميم متجاوب يعمل على جميع الأجهزة",
                  "تحسين محركات البحث (SEO)",
                  "دعم فني مستمر بعد التسليم",
                  "أكواد نظيفة وسريعة التحميل"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                    </div>
                    <span className="font-medium text-foreground/90">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-gradient-to-b from-background to-primary/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6">هل أنت جاهز لبدء مشروعك؟</h2>
              <p className="text-muted-foreground text-lg mb-8">
                دعنا نتحدث عن فكرتك وكيف يمكنني مساعدتك في تحقيقها. أنا متاح دائماً للنقاش وتقديم الاستشارات.
              </p>

              <div className="space-y-6 mb-10">
                <a href="mailto:bdalzyzalamam744@gmail.com" className="flex items-center gap-4 p-4 rounded-xl bg-card hover:bg-white/5 border border-white/5 transition-colors group">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">البريد الإلكتروني</h3>
                    <p className="text-muted-foreground font-mono text-sm sm:text-base">bdalzyzalamam744@gmail.com</p>
                  </div>
                </a>

                <a href="tel:0903670585" className="flex items-center gap-4 p-4 rounded-xl bg-card hover:bg-white/5 border border-white/5 transition-colors group">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">رقم الهاتف</h3>
                    <p className="text-muted-foreground font-mono text-lg">0903670585</p>
                  </div>
                </a>
              </div>
            </motion.div>

            <ContactForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-white/5 bg-background">
        <div className="container mx-auto px-4 text-center">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground text-sm">
              © {new Date().getFullYear()} عبدالعزيز الإمام. جميع الحقوق محفوظة.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">سياسة الخصوصية</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">شروط الاستخدام</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
