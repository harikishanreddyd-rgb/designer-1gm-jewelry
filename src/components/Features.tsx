import { ShieldCheck, Truck, Gem, Clock } from "lucide-react";

const features = [
  {
    icon: Gem,
    title: "Premium Quality",
    description: "Crafted with high-grade materials to ensure long-lasting shine and durability.",
  },
  {
    icon: ShieldCheck,
    title: "1 Gram Gold Guarantee",
    description: "Authentic 1 gram gold plating that looks and feels like real gold jewelry.",
  },
  {
    icon: Truck,
    title: "Pan India Shipping",
    description: "Fast and secure delivery across all major cities and towns in India.",
  },
  {
    icon: Clock,
    title: "Timeless Designs",
    description: "A perfect blend of traditional artistry and contemporary fashion trends.",
  },
];

export default function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center p-6 rounded-xl hover:bg-amber-50 transition-colors duration-300 group"
            >
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-amber-200 transition-colors">
                <feature.icon className="w-8 h-8 text-amber-700" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3 font-serif">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
