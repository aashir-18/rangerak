import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Users, Calendar } from 'lucide-react';

const Resorts = () => {
  const resorts = [
    {
      id: 1,
      title: 'Island Heights',
      description: 'An exclusive collection of 165 meticulously crafted residences ideally situated to take advantage of the attractions of Al Marjan Island.',
      href: '/island-heights',
      features: ['165 Residences', 'Al Marjan Island', 'Luxury Amenities'],
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 2,
      title: 'The Beach Vista',
      description: 'Featuring luxurious studio, 1-bedroom, and 2-bedroom apartments, inspired by the serene beauty of the coastline.',
      href: '/the-beach-vista',
      features: ['Ocean Views', 'Modern Design', 'Premium Location'],
      image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 3,
      title: 'The Beach Residence',
      description: 'Offering 412 generously sized contemporary apartments and 11 charming townhouses.',
      href: '/the-beach-residences',
      features: ['412 Apartments', '11 Townhouses', 'Contemporary Design'],
      image: 'https://images.unsplash.com/photo-1601760562234-9814eea6663a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 4,
      title: 'The Beach House',
      description: 'Nestled on the picturesque Al Marjan Island, with 88 exquisite apartments ranging from cozy studios to spacious three-bedroom lofts.',
      href: '/the-beach-house',
      features: ['88 Apartments', 'Studio to 3BR', 'Al Marjan Island'],
      image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    }
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Luxury <span className="text-primary-600">Resorts</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience world-class hospitality and unparalleled comfort at our exclusive resort destinations, 
            where every detail is crafted for your ultimate relaxation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {resorts.map((resort, index) => (
            <motion.div
              key={resort.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={resort.image}
                  alt={resort.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex flex-wrap gap-2">
                    {resort.features.map((feature, idx) => (
                      <span 
                        key={idx}
                        className="px-3 py-1 bg-white/90 text-gray-800 text-sm font-medium rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary-600 transition-colors">
                  {resort.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {resort.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span>RAK</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      <span>Luxury</span>
                    </div>
                  </div>
                  
                  <a 
                    href={resort.href}
                    className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 transition-colors group"
                  >
                    Explore
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Resorts;
