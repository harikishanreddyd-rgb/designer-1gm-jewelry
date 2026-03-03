import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Star, Heart } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Royal Kundan Necklace Set",
    category: "Necklaces",
    price: "₹2,499",
    image: "https://images.unsplash.com/photo-1599643478518-17488fbbcd75?q=80&w=1974&auto=format&fit=crop",
    rating: 5,
  },
  {
    id: 2,
    name: "Antique Gold Jhumkas",
    category: "Earrings",
    price: "₹899",
    image: "https://images.unsplash.com/photo-1635767798638-3e252346484e?q=80&w=1974&auto=format&fit=crop",
    rating: 4.8,
  },
  {
    id: 3,
    name: "Traditional Temple Bangles",
    category: "Bangles",
    price: "₹1,299",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=2070&auto=format&fit=crop",
    rating: 4.9,
  },
  {
    id: 4,
    name: "Bridal Choker Set",
    category: "Bridal",
    price: "₹3,999",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2070&auto=format&fit=crop",
    rating: 5,
  },
  {
    id: 5,
    name: "Matte Finish Long Haram",
    category: "Necklaces",
    price: "₹2,899",
    image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=1991&auto=format&fit=crop",
    rating: 4.7,
  },
  {
    id: 6,
    name: "Stone Studded Maang Tikka",
    category: "Accessories",
    price: "₹599",
    image: "https://images.unsplash.com/photo-1630019852942-f89202989a51?q=80&w=2062&auto=format&fit=crop",
    rating: 4.6,
  },
];

export default function ProductGrid() {
  return (
    <section id="collections" className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
            Featured Collections
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our handpicked selection of premium 1 gram gold jewelry, crafted with precision and elegance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden group border border-gray-100"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-sm cursor-pointer hover:text-red-500 transition-colors">
                  <Heart className="w-5 h-5" />
                </div>
                <div className="absolute bottom-4 left-4 right-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <Button className="w-full bg-white/95 backdrop-blur-md text-gray-900 hover:bg-amber-50 shadow-lg border border-gray-200">
                    <ShoppingBag className="w-4 h-4 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-medium text-amber-600 uppercase tracking-wider bg-amber-50 px-2 py-1 rounded-md">
                    {product.category}
                  </span>
                  <div className="flex items-center text-amber-500 text-sm font-medium">
                    <Star className="w-4 h-4 fill-current mr-1" />
                    {product.rating}
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-amber-700 transition-colors">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-xl font-bold text-gray-900">{product.price}</span>
                  <span className="text-sm text-gray-500 line-through">
                    {/* Calculate a fake original price for effect */}
                    ₹{parseInt(product.price.replace(/[^0-9]/g, '')) + 500}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" className="border-amber-600 text-amber-700 hover:bg-amber-50 px-8 py-6 rounded-full text-lg">
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
}
