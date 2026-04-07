import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, GraduationCap, Globe } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-blue-50 text-blue-600 border border-blue-100 mb-8">
            <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-ping" />
            Шинэ элсэлт эхэллээ
          </span>
          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-gray-900 mb-8">
            Солонгос хэлийг <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
              Хамгийн хялбараар
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-gray-600 mb-12 leading-relaxed">
            Мэргэжлийн багш нартай, уян хатан хуваарьтайгаар Солонгос хэлийг сурч, 
            өөрийн мөрөөдөлдөө нэг алхам ойртоорой.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/schedule"
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl text-lg font-bold shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 hover:scale-105 flex items-center justify-center group"
            >
              Сургалтанд бүртгүүлэх
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/dashboard"
              className="w-full sm:w-auto px-8 py-4 bg-white text-gray-900 rounded-2xl text-lg font-bold border border-gray-200 hover:border-blue-500 hover:text-blue-600 transition-all duration-300 flex items-center justify-center"
            >
              Хөтөлбөр үзэх
            </Link>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {[
            { icon: BookOpen, label: 'Хөтөлбөр', value: '10+', color: 'text-blue-600', bg: 'bg-blue-50' },
            { icon: GraduationCap, label: 'Төгсөгчид', value: '500+', color: 'text-purple-600', bg: 'bg-purple-50' },
            { icon: Globe, label: 'Тэтгэлэг', value: '100%', color: 'text-pink-600', bg: 'bg-pink-50' },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="p-8 bg-white/50 backdrop-blur-sm rounded-3xl border border-gray-100 hover:border-blue-200 transition-all duration-300 group"
            >
              <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform", stat.bg)}>
                <stat.icon className={cn("w-6 h-6", stat.color)} />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className="text-gray-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
