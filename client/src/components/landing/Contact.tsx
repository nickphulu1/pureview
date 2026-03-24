import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const reviews = [
  {
    name: "Oscar Molund",
    text: "Pureview har både ett trevligt bemötande och en väldigt bra service. Dessutom har dem ett riktigt bra pris. Pureview är trevliga, effektiva, noggranna och prisvärda.",
    title: "Trevliga, noggranna, prisvärda",
    img: "https://framerusercontent.com/images/Sb7erGvLWut2PiljJmpeY3ZFJOs.jpeg?width=400&height=400",
    stars: 5,
  },
  {
    name: "G. Fogel",
    text: "Trevlig och ambitiös, kom i tid och gjorde ett enastående arbete med våra fönster som vissa är så stora 2.5x2.5m. Men allt löstes med lite samarbete från mig, så gick det smidigt.",
    title: "Trevlig, ambitiös och kanon resultat",
    img: "https://framerusercontent.com/images/MdrrkGgxU7pyDtTyhke7qgQzJ6U.jpg?width=400&height=400",
    stars: 5,
  },
  {
    name: "Anna Hallenbom",
    text: "Vi var jättenöjda med fönstertvätten. De var noggranna och trevliga! Vi kommer garanterat bli en återkommande kund.",
    title: "Vi var jättenöjda",
    img: "https://framerusercontent.com/images/Ok9QGD4wUXoiBrOksyDAmq4Bkqg.png?width=73&height=73",
    stars: 5,
  },
  {
    name: "Jonas",
    text: "Arrived on time, serious easy communication and they cleaned our challenging ceiling windows with ease, which other companies say no to clean. We are happy with the result and will hire them again.",
    title: "Great",
    img: "https://framerusercontent.com/images/3lIxtUhx6QMvzMYuPWl8Me0zvlM.webp?width=400&height=400",
    stars: 5,
  },
  {
    name: "Bokani Ncube",
    text: "I hired Pureview to clean my apartment before moving out, and they exceeded my expectations. Both the interior and windows were left absolutely spotless.",
    title: "Interior and window cleaning",
    img: "https://framerusercontent.com/images/rVaHJiPH2gvmxfC5JNafSddRs.png?width=73&height=73",
    stars: 5,
  },
  {
    name: "Björn",
    text: "They did a great job with our windows even though some of them are a bit old and not the easiest to clean. Arrived on time as well :)",
    title: "They did a great job",
    img: "https://framerusercontent.com/images/JMpjGMIlVfqPfFfM7GOEZ1G3XQ.webp?width=400&height=400",
    stars: 5,
  },
];

const faqItems = [
  {
    q: "Hur ofta rekommenderas fönsterputs?",
    a: "Vi rekommenderar fönsterputs minst 2 gånger per år – på våren och hösten. Om du bor nära en väg med mycket trafik eller i ett industritätt område kan det behövas oftare, upp till 4 gånger per år.",
  },
  {
    q: "Kan ni putsa även på vintern?",
    a: "Ja! Vi kan putsa fönster under vintern om temperaturen är över 0°C. Vi använder speciella frostskyddsmedel för att säkerställa ett perfekt resultat även i kallare väder.",
  },
  {
    q: "Tar ni med eget material och utrustning?",
    a: "Ja, vi tar med all nödvändig utrustning och miljövänliga rengöringsprodukter. Du behöver inte förbereda något – vi sköter allt.",
  },
  {
    q: "Ingår båda sidor av fönstret?",
    a: "Ja, i vår standardtjänst ingår rengöring av båda sidor av fönstret, inklusive fönsterkarmar och fönsterbräden om inget annat specificerats i offerten.",
  },
];

export function Contact() {
  return (
    <>
      <section id="recensioner" className="py-16 md:py-24 bg-primary/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-full px-4 py-1.5 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
              ))}
              <span className="ml-1 text-sm font-semibold text-amber-700">Always 4.4 Star</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              Vad har våra kunder att{" "}
              <span className="text-primary">säga om oss?</span>
            </h2>
            <a
              href="https://se.trustpilot.com/review/pureview.se"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-medium text-sm"
            >
              Läs alla recensioner på Trustpilot →
            </a>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {reviews.map((r, i) => (
              <motion.div
                key={r.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-primary/10 flex flex-col gap-4"
              >
                <div className="flex items-center gap-1">
                  {[...Array(r.stars)].map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <div>
                  <p className="font-bold text-gray-900 mb-1">{r.title}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{r.text}</p>
                </div>
                <div className="flex items-center gap-3 mt-auto">
                  <img
                    src={r.img}
                    alt={r.name}
                    className="w-10 h-10 rounded-full object-cover border border-primary/20"
                  />
                  <span className="font-semibold text-gray-800 text-sm">{r.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-primary text-white text-center">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6">
              Upplev skillnaden med PureView
            </h2>
            <p className="text-white/85 text-lg mb-8 max-w-xl mx-auto">
              Boka din kostnadsfria offert idag och se varför hundratals nöjda kunder litar på oss.
            </p>
            <Button
              size="lg"
              asChild
              className="bg-white text-primary hover:bg-primary/5 text-base px-10 py-6 font-bold shadow-lg border border-white/20"
            >
              <a href="https://pureview.se/bokning" target="_blank" rel="noopener noreferrer">
                HÄMTA DIN KOSTNADSFRIA OFFERT
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      <section id="faq" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              Har du frågor?{" "}
              <span className="text-primary">Vi har svaren</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Accordion type="single" collapsible className="space-y-3">
              {faqItems.map((item, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="border border-primary/15 rounded-xl px-6 shadow-sm bg-white hover:border-primary/30 transition-colors"
                >
                  <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-primary py-5">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 pb-5 leading-relaxed">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      <footer className="bg-gray-950 text-gray-400 py-10">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <span className="text-white font-bold text-xl">PureView</span>
          </div>
          <p className="text-sm mb-1">
            &copy; {new Date().getFullYear()} PureView. Alla rättigheter förbehållna.
          </p>
          <a
            href="https://pureview.se"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-primary hover:text-primary/80 transition-colors"
          >
            pureview.se
          </a>
        </div>
      </footer>
    </>
  );
}
