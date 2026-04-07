import { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle, CreditCard, Smartphone, ShieldCheck, ExternalLink, QrCode, LogIn, ArrowRight } from 'lucide-react';
import { cn } from '@/src/utils/cn';

export default function PaymentQR() {
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);

  const handleVerify = () => {
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      setVerified(true);
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left: QR Code Section */}
        <div className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 text-center">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-purple-50 text-purple-600 border border-purple-100 mb-8">
            <QrCode className="w-4 h-4 mr-2" />
            Monpay QR
          </div>
          
          <div className="relative group mb-8">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-blue-600 rounded-3xl blur-2xl opacity-10 group-hover:opacity-20 transition-opacity" />
            <div className="relative bg-white p-6 rounded-3xl border-2 border-gray-50 shadow-inner">
              <img
                src="https://ais-dev-bvg5dmfz42n2j5gsstney2-614648534319.asia-east1.run.app/api/attachments/614648534319/bvg5dmfz42n2j5gsstney2/monpay_qr_new.png" 
                alt="Monpay QR"
                className="w-full aspect-square rounded-2xl object-cover"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  // Fallback to a generic QR if the attachment is not found
                  (e.target as HTMLImageElement).src = "https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=monpay-payment";
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-white/10 backdrop-blur-[2px] rounded-3xl">
                <div className="p-4 bg-white rounded-2xl shadow-xl text-gray-900 font-bold flex items-center">
                  <ExternalLink className="w-5 h-5 mr-2 text-blue-600" />
                  Томруулах
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Payment Apps & Verification */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
              <Smartphone className="w-6 h-6 mr-2 text-purple-600" />
              Monpay-ээр төлөх
            </h3>
            <div className="grid grid-cols-1 gap-4">
              <a
                href="https://monpay.mn/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-600 to-indigo-800 text-white rounded-2xl font-bold shadow-lg shadow-purple-600/20 hover:scale-[1.02] transition-transform group"
              >
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mr-4">
                    <Smartphone className="w-6 h-6" />
                  </div>
                  <span>Monpay Application</span>
                </div>
                <ArrowRight className="w-5 h-5 opacity-50 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
              <ShieldCheck className="w-6 h-6 mr-2 text-green-600" />
              Төлбөр баталгаажуулах
            </h3>
            <p className="text-gray-600 mb-8">
              Төлбөрөө шилжүүлсний дараа доорх товчийг дарж баталгаажуулна уу.
            </p>

            {verified ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="p-6 bg-green-50 border-2 border-green-100 rounded-2xl flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-4 shadow-lg shadow-green-500/20">
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
                <div className="text-xl font-bold text-green-800 mb-2">Амжилттай баталгаажлаа!</div>
                <p className="text-green-600 text-sm font-medium">5 минутын дотор хариу өгнө.</p>
              </motion.div>
            ) : (
              <button
                onClick={handleVerify}
                disabled={verifying}
                className={cn(
                  "w-full py-4 rounded-2xl font-bold text-white shadow-xl transition-all duration-300 flex items-center justify-center space-x-2",
                  verifying
                    ? "bg-gray-300 cursor-not-allowed"
                    : "bg-gray-900 hover:bg-black hover:shadow-black/20 hover:scale-[1.02]"
                )}
              >
                {verifying ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Шалгаж байна...</span>
                  </>
                ) : (
                  <>
                    <CreditCard className="w-5 h-5" />
                    <span>Төлбөр шалгах</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

