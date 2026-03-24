import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";

const logos = [
  { name: "SVT", src: "https://framerusercontent.com/images/It3dDYcEEbl8XQptlcBOS44iJc.svg?width=510&height=510" },
  { name: "Aftonbladet", src: "https://framerusercontent.com/images/87irRARwngJNStbyX7a6yriqZSs.png?width=264&height=258" },
  { name: "DN", src: "https://framerusercontent.com/images/PnJghPwMTDq0bud9DuRHaZ3MsGM.svg?scale-down-to=512&width=3200&height=3060" },
  { name: "Expressen", src: "https://framerusercontent.com/images/7HgcimJtIBB7fwIWXstQ12G8oQg.png?width=2980&height=1300" },
  { name: "Hemnet", src: "https://framerusercontent.com/images/d8vntzvY5X8TZ3DmLSQTcGKw5w.png?width=528&height=95" },
];

export function Hero() {
  return (
    <>
      <section className="bg-gradient-to-b from-primary/8 to-[#FBFCFE] pt-12 pb-16 md:pt-20 md:pb-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex-1 text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-1 bg-amber-50 border border-amber-200 rounded-full px-4 py-1.5 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
                <span className="ml-1 text-sm font-semibold text-amber-700">4.4 stjärnor på Trustpilot</span>
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight text-brand-dark mb-6">
                Äntligen! Hur Man Får{" "}
                <span className="text-primary">Kristallklara Fönster</span>{" "}
                Snabbt, Smidigt, Utan Stegar Eller Risk För Olyckor{" "}
                <span className="text-primary">På Mindre Än 2 Timmar, Garanterat!</span>
              </h1>

              <p className="text-lg text-brand-dark/65 mb-8 max-w-xl mx-auto lg:mx-0">
                För att få din kostnadsfria offert för fönsterputs, klicka på knappen nedan och få en gratis offert direkt online.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-8">
                <Button size="lg" asChild className="text-base px-8 py-6 shadow-lg">
                  <a href="https://pureview.se/bokning" target="_blank" rel="noopener noreferrer">
                    HÄMTA DIN KOSTNADSFRIA OFFERT
                  </a>
                </Button>
              </div>

              <div className="flex items-center gap-4 justify-center lg:justify-start">
                <div className="flex -space-x-3">
                  <img
                    src="https://framerusercontent.com/images/rVaHJiPH2gvmxfC5JNafSddRs.png?width=73&height=73"
                    alt="Kund"
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  />
                  <img
                    src="https://framerusercontent.com/images/Ok9QGD4wUXoiBrOksyDAmq4Bkqg.png?width=73&height=73"
                    alt="Kund"
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  />
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-primary flex items-center justify-center">
                    <span className="text-white text-xs font-bold">+</span>
                  </div>
                </div>
                <div>
                  <span className="font-bold text-brand-dark text-lg">200+</span>
                  <p className="text-sm text-brand-dark/55">Nöjda Kunder</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex-1 w-full max-w-sm lg:max-w-md"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-primary/15 rounded-3xl blur-xl" />
                <img
                  src="https://framerusercontent.com/images/lSQpYCX3zamZtsDbm6cf2CHHww.jpg?width=828&height=1462"
                  alt="PureView fönsterputs"
                  className="relative rounded-2xl w-full object-cover shadow-2xl max-h-[480px]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-white border-y border-primary/10 py-8">
        <div className="container mx-auto px-4">
          <p className="text-center text-sm font-semibold text-brand-dark/40 uppercase tracking-widest mb-6">
            As Seen In
          </p>
          <div className="overflow-hidden">
            <div className="flex animate-marquee gap-12 items-center">
              {[...logos, ...logos, ...logos].map((logo, i) => (
                <img
                  key={i}
                  src={logo.src}
                  alt={logo.name}
                  className="h-8 md:h-10 w-auto object-contain opacity-50 hover:opacity-80 transition-opacity flex-shrink-0"
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
