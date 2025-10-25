import { motion } from 'framer-motion';

const LuxuryVillas = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-100">
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      
      <div className="absolute inset-0 bg-black/30" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            An Exclusive Retreat,<br />Just for You
          </h2>
          
          <p className="text-xl md:text-2xl mb-8 text-gray-100 leading-relaxed max-w-3xl mx-auto">
            A private sanctuary reserved for a select few. Experience unmatched luxury, 
            breathtaking views, and world-class service in an invitation-only retreat 
            designed for those who seek the extraordinary.
          </p>
          
          <a 
            href="/luxury-villas" 
            className="inline-block px-8 py-3 border-2 border-white text-white hover:bg-white hover:text-gray-900 transition-all rounded-full text-base font-medium"
          >
            Learn More
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default LuxuryVillas;
