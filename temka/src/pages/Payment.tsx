import { motion } from 'motion/react';
import PaymentQR from '../components/PaymentQR';
import { CreditCard, ShieldCheck, Info, HelpCircle } from 'lucide-react';

export default function Payment() {
  return (
    <div className="min-h-screen pt-32 pb-20 bg-gray-50/50 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 text-center"
        >
          <div className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-blue-50 text-blue-600 border border-blue-100 mb-8">
            <CreditCard className="w-4 h-4 mr-2" />
            Төлбөр тооцоо
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Сургалтын төлбөр төлөх</h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
            Та өөрт тохиромжтой төлбөрийн хэрэгслийг ашиглан төлбөрөө шилжүүлж, 
            сургалтын эрхээ идэвхжүүлнэ үү.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Payment Section */}
          <div className="lg:col-span-3">
            <PaymentQR />
          </div>

          {/* Sidebar Info */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Info className="w-6 h-6 mr-2 text-blue-600" />
                Төлбөрийн мэдээлэл
              </h3>
              <div className="space-y-6">
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">Сургалтын төлбөр</div>
                  <div className="text-2xl font-bold text-gray-900">250,000 ₮</div>
                  <div className="text-xs text-gray-400 mt-1">/ 1 сарын хураамж /</div>
                </div>
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">Гүйлгээний утга</div>
                  <div className="text-lg font-bold text-blue-600">СУРАГЧИЙН НЭР</div>
                  <div className="text-xs text-gray-400 mt-1">Жишээ: Болд Солонгос хэл</div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <HelpCircle className="w-6 h-6 mr-2 text-purple-600" />
                Түгээмэл асуултууд
              </h3>
              <div className="space-y-4">
                {[
                  { q: 'Төлбөр хэзээ баталгаажих вэ?', a: 'Ажлын цагаар 5-10 минутын дотор.' },
                  { q: 'НӨАТ-ын баримт авах уу?', a: 'Тийм, таны имэйлээр илгээгдэнэ.' },
                  { q: 'Буцаалт хийх боломжтой юу?', a: 'Хичээл эхлэхээс өмнө боломжтой.' }
                ].map((item, i) => (
                  <div key={i} className="group cursor-help">
                    <div className="text-sm font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">{item.q}</div>
                    <div className="text-xs text-gray-500 leading-relaxed">{item.a}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-8 bg-blue-600 rounded-3xl shadow-xl shadow-blue-500/20 text-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
              <ShieldCheck className="w-12 h-12 mb-6 text-blue-200" />
              <h3 className="text-xl font-bold mb-2">Аюулгүй байдал</h3>
              <p className="text-blue-100 text-sm leading-relaxed">
                Таны гүйлгээ банкны хамгаалалттай системээр дамжин хийгдэж байна.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
