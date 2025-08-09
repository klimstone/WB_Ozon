
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Download, Rocket } from "lucide-react";

export default function Landing() {
  const [status, setStatus] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("Спасибо! Ссылка на скачивание отправлена на вашу почту.");
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans">
      {/* Hero Section */}
      <header className="max-w-7xl mx-auto px-6 pt-16 pb-24 grid md:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm">
            <Rocket className="h-4 w-4" />
            <span>Старт-пак WB/Ozon</span>
          </div>
          <h1 className="mt-6 text-5xl md:text-6xl font-bold leading-tight">
            Запуститесь на маркетплейсах <span className="text-purple-400">за 1 день</span>
          </h1>
          <p className="mt-6 text-lg text-white/70 max-w-lg">
            Готовый набор чек-листов, шаблонов и калькуляторов, чтобы начать продажи и избежать ошибок.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a href="#contact" className="rounded-xl bg-purple-500 hover:bg-purple-600 text-white px-8 py-4 font-medium shadow-lg transition">
              Получить за 990₽
            </a>
            <a href="#features" className="rounded-xl border border-white/20 px-8 py-4 font-medium hover:bg-white/10 transition">
              Что внутри пакета
            </a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <div className="aspect-square rounded-3xl bg-gradient-to-br from-purple-500/30 to-pink-500/20 border border-white/10 shadow-2xl flex items-center justify-center">
            <span className="text-white/60">Мокап коробки / превью файла</span>
          </div>
        </motion.div>
      </header>

      {/* Features Section */}
      <section id="features" className="bg-neutral-900/40 border-y border-white/5 py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
          {[
            { t: "Чек-лист выбора ниши", d: "Фильтры, оценка спроса, маржинальность, сезонность." },
            { t: "Калькулятор юнит-экономики", d: "Автоматический расчёт маржи и цены." },
            { t: "ТЗ на карточку", d: "Фото, текст, SEO-ключи, примеры." },
            { t: "Шаблон ответов", d: "FAQ, негатив, уточнения, стиль общения." },
            { t: "Чек-лист поставки", d: "Маркировка, упаковка, логистика." },
            { t: "Список штрафов", d: "Частые штрафы и как их избежать." },
          ].map((x, i) => (
            <div key={i} className="rounded-2xl border border-white/10 p-6 bg-white/5 hover:bg-white/10 transition">
              <Check className="h-6 w-6 text-purple-400" />
              <h3 className="mt-4 text-xl font-semibold">{x.t}</h3>
              <p className="mt-2 text-white/70">{x.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="bg-gradient-to-br from-purple-600 to-pink-500 py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-4">Получите «Старт-пак WB/Ozon»</h2>
          <p className="text-lg text-white/80 mb-10">Оплатите 990₽ и сразу получите ZIP-архив с файлами.</p>
          <form onSubmit={handleSubmit} className="mt-8 grid gap-4 max-w-md mx-auto">
            <input required placeholder="Имя" className="rounded-xl bg-white/10 border border-white/20 px-4 py-3" />
            <input required type="email" placeholder="Email" className="rounded-xl bg-white/10 border border-white/20 px-4 py-3" />
            <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-purple-700 px-6 py-3 font-medium shadow hover:shadow-lg transition">
              <Download className="h-4 w-4" /> Оплатить и скачать
            </button>
            {status && <div className="text-green-200">{status}</div>}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-6 py-10 text-white/60 text-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div>© {new Date().getFullYear()} Старт-пак WB/Ozon</div>
        <div>Политика конфиденциальности</div>
      </footer>
    </div>
  );
}
