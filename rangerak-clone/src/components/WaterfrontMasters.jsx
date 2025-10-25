import { motion } from 'framer-motion';

const WaterfrontMasters = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-sm text-teal-600 mb-4 tracking-wide">
            Welcome To The Range Developments Group
          </div>
          
          <h2 className="text-5xl md:text-6xl font-light text-gray-800 mb-8 leading-tight">
            The Masters of Waterfront<br />Developments
          </h2>
          
          <p className="text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Established in 2012, Range Developments is an award-winning luxury 
            developer of exceptional hotels and resorts across the Caribbean. Since 
            expanding to the UAE in 2020, we've introduced exclusive waterfront 
            properties, driving economic growth nationwide.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-lg shadow-lg group"
          >
            <img 
              src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Luxury Waterfront Development"
              className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-lg shadow-lg group"
          >
            <img 
              src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Modern Resort Architecture"
              className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WaterfrontMasters;
