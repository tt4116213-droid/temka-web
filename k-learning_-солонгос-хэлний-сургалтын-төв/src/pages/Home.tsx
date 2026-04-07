import Hero from '../components/Hero';
import { motion } from 'motion/react';
import { BookOpen, Users, Trophy, Star, ArrowRight, CheckCircle2, Sparkles, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const features = [
    {
      title: "Мэргэжлийн багш нар",
      description: "Солонгос улсад боловсрол эзэмшсэн, туршлагатай багш нар танд хичээл заана.",
      icon: Users,
      color: "from-blue-500 to-blue-600",
      shadow: "shadow-blue-500/20"
    },
    {
      title: "Уян хатан хуваарь",
      description: "Өөрийн боломжит цагтаа тохируулан хичээлийн хуваариа сонгох боломжтой.",
      icon: BookOpen,
      color: "from-purple-500 to-purple-600",
      shadow: "shadow-purple-500/20"
    },
    {
      title: "Тэтгэлэгт хөтөлбөр",
      description: "Шилдэг сурагчдад Солонгос улсад суралцах тэтгэлэгт зуучлах үйлчилгээ.",
      icon: Trophy,
      color: "from-pink-500 to-pink-600",
      shadow: "shadow-pink-500/20"
    }
  ];

  return (
    <div className="bg-white overflow-hidden">
      <Hero />

      {/* Features Section */}
      <section className="py-32 bg-gray-50/50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.05),transparent_50%)]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-bold bg-blue-50 text-blue-600 border border-blue-100 mb-6"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Бидний давуу тал
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight"
            >
              Яагаад биднийг сонгох вэ?
            </motion.h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
              Бид танд хамгийн чанартай боловсролыг хамгийн таатай орчинд олгохыг зорьдог.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="p-10 bg-white rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/30 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-gray-50 rounded-full group-hover:scale-150 transition-transform duration-700" />
                <div className={`relative w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-8 text-white shadow-lg ${feature.shadow} group-hover:rotate-6 transition-transform duration-500`}>
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="relative text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="relative text-gray-600 leading-relaxed text-lg">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900" />
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
        <div className="max-w-7xl mx-auto px-4 text-center text-white relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl lg:text-6xl font-bold mb-8 leading-tight">
              Таны ирээдүй <span className="text-blue-200">өнөөдрөөс</span> эхэлнэ
            </h2>
            <p className="text-blue-100 text-xl mb-12 leading-relaxed">
              Одоо бүртгүүлээд эхний хичээлдээ үнэ төлбөргүй суугаарай. 
              Бид таныг амжилтад хөтлөх болно.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/schedule"
                className="inline-flex items-center px-10 py-5 bg-white text-blue-600 rounded-2xl font-bold text-lg hover:bg-blue-50 transition-all shadow-2xl shadow-black/20 hover:scale-105 active:scale-95"
              >
                Одоо эхлэх
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center px-10 py-5 bg-white/10 backdrop-blur-md border border-white/30 text-white rounded-2xl font-bold text-lg hover:bg-white/20 transition-all hover:scale-105 active:scale-95"
              >
                Нэвтрэх
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
