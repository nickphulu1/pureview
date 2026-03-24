import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Clock, Shield, Leaf, Calendar } from "lucide-react";

const stats = [
  { value: ">95%", label: "Kundnöjdhet" },
  { value: "12 000+", label: "Putsade Fönster" },
  { value: "3+", label: "Års Erfarenhet" },
];

const benefits = [
  {
    icon: Shield,
    title: "Erfaren & Pålitlig",
    desc: "Över 3 års erfarenhet med hundratals nöjda kunder i hela regionen.",
  },
  {
    icon: Leaf,
    title: "Miljövänliga produkter",
    desc: "Vi använder enbart miljövänliga rengöringsprodukter som är säkra för din familj och naturen.",
  },
  {
    icon: Calendar,
    title: "Flexibel Bokning",
    desc: "Boka enkelt online när det passar dig – vi anpassar oss efter ditt schema.",
  },
  {
    icon: Clock,
    title: "Transparent Prissättning",
    desc: "Inga dolda avgifter. Du vet exakt vad du betalar innan arbetet påbörjas.",
  },
];

const warningBenefits = [
  {
    label: "VARNING",
    title: "Du Kan Vara I Seriös Risk Att Påverka Klimatförändringen",
    desc: "Använder du kemikalier på dina fönster? Dålig idé! Vi visar dig varför detta är ett STORT misstag och hur det gör dig öppen för klimatförändring.",
  },
  {
    label: "AVSLÖJAT",
    title: "De Beprövade Strategierna För Fönsterputsning",
    desc: "Vi har använt för att rengöra över 12 000 fönster. Vi avslöjar de skottsäkra strategier vi konsekvent använt under de senaste 3 åren.",
  },
  {
    label: "3 TIPS",
    title: "3 Enkla Tips För Att Få Fläckfria Fönster På Så Lite Som 30min",
    desc: "Dessa strategier kan hjälpa dig att rengöra dina fönster snabbare än du någonsin trodde var möjligt.",
  },
  {
    label: "MISSTAG",
    title: "De Förödande Misstagen Som Praktiskt Begåtts Av Alla Husägare",
    desc: "Nästan varje husägare som vill få fläckfria fönster gör dessa vanliga men ändå ödesdigra misstag – ta reda på vad de är så att du kan undvika dem!",
  },
];

function CtaButton({ className = "" }: { className?: string }) {
  return (
    <Button size="lg" asChild className={`text-base px-8 py-6 shadow-lg ${className}`}>
      <a href="https://pureview.se/bokning" target="_blank" rel="noopener noreferrer">
        HÄMTA DIN KOSTNADSFRIA OFFERT
      </a>
    </Button>
  );
}

export function Features() {
  return (
    <>
      <section id="om-oss" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 order-2 lg:order-1"
            >
              <img
                src="https://framerusercontent.com/images/YyJU6OjDA2KuJUAQRVbhC0csSQ.png?width=1080&height=1920"
                alt="PureView fönsterputs arbete"
                className="rounded-2xl w-full object-cover max-h-[500px] shadow-xl"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 order-1 lg:order-2"
            >
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
                Äntligen...Ett Snabbt & Smidigt Sätt Att Få{" "}
                <span className="text-primary">Fläckfria Fönster!</span>
              </h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Är du trött på smutsiga fönster? Trött på att putsa dina fönster för att senare hitta ränder och fläckar? På PureView hjälper vi hushåll att få fläckfria fönster{" "}
                <strong className="text-gray-800">utan stegar eller risker för olyckor på mindre än 2 timmar – garanterat!</strong>
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Under de senaste åren har vi hjälpt hundratals husägare att enkelt få fläckfria fönster utan de dagar av hårt arbete och försök som krävs när man gör det själv.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {benefits.map((b) => (
                  <div key={b.title} className="flex items-start gap-3 p-4 rounded-xl bg-primary/5 border border-primary/15">
                    <b.icon className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{b.title}</p>
                      <p className="text-gray-500 text-sm mt-0.5">{b.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <CtaButton />
            </motion.div>
          </div>
        </div>
      </section>

      <section id="tjanster" className="py-16 md:py-24 bg-primary/8">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              Följ Helt Enkelt Våra Råd Till Ett{" "}
              <span className="text-primary">Fläckfritt Avslut</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Att få fläckfria fönster kan vara mycket lättare än du tror. Vi har gjort allt det hårda arbetet åt dig – du behöver bara boka!
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 max-w-4xl mx-auto">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center bg-white rounded-2xl p-8 shadow-sm border border-primary/15"
              >
                <div className="text-4xl md:text-5xl font-extrabold text-primary mb-2">{s.value}</div>
                <div className="text-gray-600 font-medium">{s.label}</div>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center">
            <CtaButton />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gray-950 text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1"
            >
              <div className="inline-block bg-red-500 text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-6">
                Viktig statistik
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold mb-6 leading-tight">
                74% Av Hushåll{" "}
                <span className="text-primary">Kommer Aldrig Att Få Fläckfria Fönster</span>{" "}
                Utan Rätt Hjälp
              </h2>
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                Tyvärr kommer 74% av alla som putsar själva aldrig att uppnå deras fläckfria dröm. Det är inte deras fel – de har helt enkelt inte lärt sig de rätta teknikerna.
              </p>
              <p className="text-gray-300 mb-8 leading-relaxed">
                Vi kan visa dig exakt vad vi gjorde för att uppnå över 12 000 fläckfria fönster och hur du kan uppnå ett fläckfritt avslut med samma strategier.
              </p>
              <Button size="lg" asChild className="text-base px-8 py-6 shadow-lg">
                <a href="https://pureview.se/bokning" target="_blank" rel="noopener noreferrer">
                  HÄMTA DIN KOSTNADSFRIA OFFERT
                </a>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1"
            >
              <img
                src="https://framerusercontent.com/images/RsXYEW3K1p7Wnc78PExfLIF7e9k.jpg?width=4032&height=3024"
                alt="Fläckfria fönster av PureView"
                className="rounded-2xl w-full object-cover max-h-[400px] shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              Fördelarna med att säkra en{" "}
              <span className="text-primary">gratis offert</span> med PureView
            </h2>
          </motion.div>

          <div className="space-y-4 mb-12">
            {warningBenefits.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-4 p-6 rounded-xl border border-primary/10 bg-white shadow-sm hover:shadow-md hover:border-primary/25 transition-all"
              >
                <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <span className="inline-block text-xs font-bold text-red-500 uppercase tracking-widest mb-1">{item.label}</span>
                  <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center">
            <CtaButton />
          </div>
        </div>
      </section>
    </>
  );
}
