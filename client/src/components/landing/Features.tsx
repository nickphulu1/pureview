import { motion } from "framer-motion";
import {
  BarChart3,
  Zap,
  Shield,
  Settings,
  Users,
  Globe,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const features = [
  {
    title: "Real-time Analytics",
    description: "Get instant insights with our powerful analytics dashboard",
    icon: BarChart3,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
  },
  {
    title: "Lightning Fast",
    description: "Optimized performance for the smoothest experience",
    icon: Zap,
    image: "https://images.unsplash.com/photo-1556228578-567ba127e37f",
  },
  {
    title: "Enterprise Security",
    description: "Bank-grade security to protect your valuable data",
    icon: Shield,
    image: "https://images.unsplash.com/photo-1524678606370-a47ad25cb82a",
  },
  {
    title: "Easy Integration",
    description: "Simple setup process with your existing tools",
    icon: Settings,
    image: "https://images.unsplash.com/photo-1525904097878-94fb15835963",
  },
  {
    title: "Team Collaboration",
    description: "Work together seamlessly with your team",
    icon: Users,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f",
  },
  {
    title: "Global Access",
    description: "Access your data from anywhere in the world",
    icon: Globe,
    image: "https://images.unsplash.com/photo-1642942552831-f4cb4ec9988a",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-4"
          >
            Powerful Features
          </motion.h2>
          <p className="text-xl text-gray-600">
            Everything you need to succeed in the digital world
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="group hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mb-4">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{feature.description}</p>
                  <div className="relative rounded-lg overflow-hidden">
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
