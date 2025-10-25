import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      
      <div className="absolute inset-0 bg-black/10" />
      
      <div className="relative z-10 flex-1 flex items-end pb-20 pt-28">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-4 gap-4"
          >
            <div>
              <label className="block text-white text-xs mb-2 font-light">Property Type</label>
              <div className="relative">
                <select className="w-full bg-white/20 backdrop-blur-sm text-white border border-white/30 rounded px-4 py-3 pr-10 appearance-none focus:outline-none focus:ring-1 focus:ring-white/50">
                  <option className="text-gray-800">Any</option>
                  <option className="text-gray-800">Apartment</option>
                  <option className="text-gray-800">Villa</option>
                  <option className="text-gray-800">Townhouse</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-white text-xs mb-2 font-light">Bedroom</label>
              <div className="relative">
                <select className="w-full bg-white/20 backdrop-blur-sm text-white border border-white/30 rounded px-4 py-3 pr-10 appearance-none focus:outline-none focus:ring-1 focus:ring-white/50">
                  <option className="text-gray-800">Any</option>
                  <option className="text-gray-800">Studio</option>
                  <option className="text-gray-800">1</option>
                  <option className="text-gray-800">2</option>
                  <option className="text-gray-800">3</option>
                  <option className="text-gray-800">4+</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-white text-xs mb-2 font-light">Starting Price</label>
              <div className="relative">
                <select className="w-full bg-white/20 backdrop-blur-sm text-white border border-white/30 rounded px-4 py-3 pr-10 appearance-none focus:outline-none focus:ring-1 focus:ring-white/50">
                  <option className="text-gray-800">AED</option>
                  <option className="text-gray-800">Any</option>
                  <option className="text-gray-800">AED 500k</option>
                  <option className="text-gray-800">AED 1M</option>
                  <option className="text-gray-800">AED 2M</option>
                  <option className="text-gray-800">AED 5M+</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white pointer-events-none" />
              </div>
            </div>

            <div className="flex items-end">
              <button className="w-full bg-teal-600 hover:bg-teal-700 text-white rounded px-6 py-3 transition-colors font-medium">
                Search Properties
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
