import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Smartphone } from "lucide-react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct WhatsApp URL
    const phoneNumber = "249903670585";
    const text = `الاسم: ${name}%0Aالرسالة: ${message}`;
    const url = `https://wa.me/${phoneNumber}?text=${text}`;
    
    window.open(url, "_blank");
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="bg-card/50 backdrop-blur-sm p-8 md:p-10 rounded-3xl border border-white/5"
    >
      <h3 className="text-2xl font-bold mb-6 text-foreground">أرسل رسالة مباشرة</h3>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium text-muted-foreground">
            الاسم الكريم
          </label>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-background/50 border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary transition-colors outline-none"
            placeholder="أدخل اسمك هنا"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="message" className="text-sm font-medium text-muted-foreground">
            تفاصيل المشروع
          </label>
          <textarea
            id="message"
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={4}
            className="w-full px-4 py-3 rounded-xl bg-background/50 border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary transition-colors outline-none resize-none"
            placeholder="أخبرني المزيد عن فكرتك..."
          />
        </div>

        <button
          type="submit"
          className="w-full py-4 rounded-xl font-bold text-lg bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-lg shadow-green-500/20 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
        >
          <Smartphone className="w-5 h-5" />
          إرسال عبر واتساب
        </button>
      </form>
    </motion.div>
  );
}
