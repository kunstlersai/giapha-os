"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Info, Mail, ShieldAlert } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#fafaf9] selection:bg-amber-200 selection:text-amber-900 relative">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-size-[24px_24px] pointer-events-none"></div>

      <Link href="/dashboard" className="btn absolute top-6 left-6 z-20">
        <ArrowLeft className="size-4 group-hover:-translate-x-1 transition-transform" />
        Quay láº¡i
      </Link>

      <div className="flex-1 flex flex-col justify-center items-center px-4 py-20 relative z-10 w-full mb-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="max-w-3xl w-full"
        >
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-stone-200 mb-8 mt-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-amber-100/50 text-amber-700 rounded-2xl">
                <Info className="size-6" />
              </div>
              <h1 className="title">Giá»›i thiá»‡u dá»± Ã¡n</h1>
            </div>

            <div className="max-w-none">
              <p className="text-stone-600 leading-relaxed text-[15px] mb-8">
                <strong className="text-stone-800">Gia phả Tộc Lê Tấn</strong> lÃ  má»™t
                giáº£i phÃ¡p mÃ£ nguá»“n má»Ÿ Ä‘Æ°á»£c thiáº¿t káº¿ giÃºp cÃ¡c dÃ²ng há», gia Ä‘Ã¬nh
                tá»± xÃ¢y dá»±ng vÃ  quáº£n lÃ½ cÃ¢y pháº£ há»‡ cá»§a riÃªng mÃ¬nh. Dá»± Ã¡n giÃºp báº£o
                tá»“n vÃ  truyá»n Ä‘áº¡t láº¡i thÃ´ng tin cá»™i nguá»“n má»™t cÃ¡ch trá»±c quan,
                hiá»‡n Ä‘áº¡i, vÃ  Ä‘áº·c biá»‡t lÃ  an toÃ n.
              </p>

              <div className="mt-8 mb-4 border-t border-stone-100 pt-8 flex items-center gap-3">
                <div className="p-2.5 bg-rose-50 text-rose-600 rounded-xl">
                  <ShieldAlert className="size-5" />
                </div>
                <h2 className="text-xl font-bold text-stone-900">
                  TuyÃªn bá»‘ tá»« chá»‘i trÃ¡ch nhiá»‡m & Quyá»n riÃªng tÆ°
                </h2>
              </div>

              <div className="bg-stone-50 border border-stone-200/60 rounded-2xl p-6 text-[14.5px] leading-relaxed">
                <p className="font-bold text-stone-800 mb-4 bg-white py-2 px-3 rounded-lg border border-stone-200 shadow-sm inline-block">
                  Dá»± Ã¡n nÃ y chá»‰ cung cáº¥p mÃ£ nguá»“n (source code). KhÃ´ng cÃ³ báº¥t ká»³
                  dá»¯ liá»‡u cÃ¡ nhÃ¢n nÃ o Ä‘Æ°á»£c thu tháº­p hay lÆ°u trá»¯ bá»Ÿi tÃ¡c giáº£.
                </p>

                <ul className="space-y-4 text-stone-600 list-disc pl-5">
                  <li>
                    <strong className="text-stone-800">
                      Tá»± lÆ°u trá»¯ hoÃ n toÃ n (Self-hosted):
                    </strong>{" "}
                    Khi báº¡n triá»ƒn khai á»©ng dá»¥ng, toÃ n bá»™ dá»¯ liá»‡u gia pháº£ (tÃªn,
                    ngÃ y sinh, quan há»‡, thÃ´ng tin liÃªn há»‡...) Ä‘Æ°á»£c lÆ°u trá»¯{" "}
                    <strong className="text-stone-800">
                      trong tÃ i khoáº£n Supabase cá»§a chÃ­nh báº¡n
                    </strong>
                    . TÃ¡c giáº£ dá»± Ã¡n khÃ´ng cÃ³ quyá»n truy cáº­p vÃ o database Ä‘Ã³.
                  </li>
                  <li>
                    <strong className="text-stone-800">
                      KhÃ´ng thu tháº­p dá»¯ liá»‡u:
                    </strong>{" "}
                    KhÃ´ng cÃ³ analytics, khÃ´ng cÃ³ tracking, khÃ´ng cÃ³ telemetry,
                    khÃ´ng cÃ³ báº¥t ká»³ hÃ¬nh thá»©c thu tháº­p thÃ´ng tin ngÆ°á»i dÃ¹ng nÃ o
                    Ä‘Æ°á»£c tÃ­ch há»£p trong mÃ£ nguá»“n.
                  </li>
                  <li>
                    <strong className="text-stone-800">
                      Báº¡n kiá»ƒm soÃ¡t dá»¯ liá»‡u cá»§a báº¡n:
                    </strong>{" "}
                    Má»i dá»¯ liá»‡u gia Ä‘Ã¬nh, thÃ´ng tin thÃ nh viÃªn Ä‘á»u náº±m hoÃ n toÃ n
                    trong cÆ¡ sá»Ÿ dá»¯ liá»‡u Supabase mÃ  báº¡n táº¡o vÃ  quáº£n lÃ½. Báº¡n cÃ³
                    thá»ƒ xÃ³a, xuáº¥t hoáº·c di chuyá»ƒn dá»¯ liá»‡u báº¥t cá»© lÃºc nÃ o.
                  </li>
                  <li>
                    <strong className="text-stone-800">Demo cÃ´ng khai:</strong>{" "}
                    Trang demo táº¡i{" "}
                    <code className="bg-white border border-stone-200 px-1 py-0.5 rounded text-[13px] text-amber-700">
                      giapha-os.homielab.com
                    </code>{" "}
                    sá»­ dá»¥ng dá»¯ liá»‡u máº«u hÆ° cáº¥u, khÃ´ng chá»©a thÃ´ng tin cá»§a ngÆ°á»i
                    tháº­t. KhÃ´ng nÃªn nháº­p thÃ´ng tin cÃ¡ nhÃ¢n tháº­t vÃ o trang demo.
                  </li>
                </ul>
              </div>

              <div className="mt-8 mb-4 border-t border-stone-100 pt-8 flex items-center gap-3">
                <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
                  <Mail className="size-5" />
                </div>
                <h2 className="text-xl font-bold text-stone-900">
                  LiÃªn há»‡ & GÃ³p Ã½
                </h2>
              </div>

              <p className="text-stone-600 leading-relaxed text-[15px] mb-8">
                Náº¿u báº¡n cÃ³ báº¥t ká»³ tháº¯c máº¯c, Ä‘á» xuáº¥t tÃ­nh nÄƒng, bÃ¡o lá»—i khi sá»­
                dá»¥ng pháº§n má»m, hoáº·c muá»‘n tháº£o luáº­n thÃ¬ xin vui lÃ²ng gá»­i email vá»
                Ä‘á»‹a chá»‰:{` `}
                <a
                  href="mailto:giaphaos@homielab.com"
                  className="font-semibold text-amber-700 hover:text-amber-600 transition-colors inline-flex items-center gap-1.5 mt-2"
                >
                  giaphaos@homielab.com
                </a>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}


