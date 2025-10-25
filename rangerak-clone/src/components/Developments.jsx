import { motion } from 'framer-motion';

const Developments = () => {
  const developments = [
    {
      id: 1,
      title: 'Island Heights',
      description: 'An exclusive collection of 165 meticulously crafted residences ideally situated to take advantage of the attractions of Al Marjan Island.',
      href: '/island-heights',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 2,
      title: 'The Beach Vista',
      description: 'Featuring luxurious studio, 1-bedroom, and 2-bedroom apartments, inspired by the serene beauty of the coastline.',
      href: '/the-beach-vista',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 3,
      title: 'The Beach Residences',
      description: 'Offering 412 generously sized contemporary apartments and 11 charming townhouses.',
      href: '/the-beach-residences',
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 4,
      title: 'The Beach House',
      description: 'Nestled on the picturesque Al Marjan Island, with 88 exquisite apartments ranging from cozy studios to spacious three-bedroom lofts.',
      href: '/the-beach-house',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-100 to-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-light text-gray-700 mb-3 tracking-wide">
            SEASIDE LUXURY
          </h2>
          <div className="w-16 h-0.5 bg-gray-400 mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {developments.map((development, index) => (
            <motion.a
              key={development.id}
              href={development.href}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="p-6 pb-4">
                <h3 className="text-xl font-light text-gray-800 mb-3 group-hover:text-gray-600 transition-colors">
                  {development.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4 min-h-[80px]">
                  {development.description}
                </p>
              </div>
              
              <div className="relative overflow-hidden">
                <img 
                  src={development.image}
                  alt={development.title}
                  className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Developments;
