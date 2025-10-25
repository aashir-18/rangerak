import { motion } from 'framer-motion';

const RangeDevelopments = () => {
  const stats = [
    { value: '14+', label: 'Years' },
    { value: '8+', label: 'Creations' },
    { value: '$1bn+', label: 'Portfolio' }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl font-light text-gray-800 mb-4">
              Range<br />Developments
            </h2>
            
            <div className="w-16 h-0.5 bg-gray-800 mb-6"></div>
            
            <p className="text-sm text-gray-600 mb-2 font-medium tracking-wide">
              Award-Winning Luxury Developer
            </p>
            
            <p className="text-gray-700 leading-relaxed mb-12 max-w-lg">
              Range Developments, founded in 2011, is an award-winning luxury developer 
              in the Eastern Caribbean. Renowned for crafting exquisite 5-star resorts, 
              it sets the standard for opulence and quality, ensuring each creation is 
              a masterpiece of elegance and innovation.
            </p>
            
            <div className="flex items-start space-x-12">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="text-5xl font-light text-gray-800 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative w-full h-[600px] bg-gradient-to-br from-blue-50/30 to-white overflow-hidden">
              <svg 
                viewBox="0 0 800 600" 
                className="w-full h-full"
                style={{ filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.05))' }}
              >
                <defs>
                  <pattern id="waves" patternUnits="userSpaceOnUse" width="40" height="8">
                    <path d="M0 4 Q 10 0, 20 4 T 40 4" stroke="#60a5fa" strokeWidth="0.5" fill="none" opacity="0.3"/>
                  </pattern>
                </defs>
                
                <rect width="800" height="600" fill="url(#waves)"/>
                
                <g id="palm-trees" opacity="0.4">
                  <circle cx="120" cy="140" r="4" fill="#4ade80"/>
                  <line x1="120" y1="144" x2="120" y2="165" stroke="#86efac" strokeWidth="2"/>
                  <path d="M 115 145 Q 105 140, 100 145" stroke="#86efac" strokeWidth="1.5" fill="none"/>
                  <path d="M 125 145 Q 135 140, 140 145" stroke="#86efac" strokeWidth="1.5" fill="none"/>
                  
                  <circle cx="140" cy="155" r="3" fill="#4ade80"/>
                  <line x1="140" y1="158" x2="140" y2="175" stroke="#86efac" strokeWidth="1.5"/>
                </g>
                
                <path 
                  d="M 150 250 Q 200 200, 300 220 Q 450 245, 550 200 Q 620 170, 680 190 L 680 350 Q 600 380, 500 350 Q 380 315, 300 340 Q 220 360, 150 330 Z" 
                  fill="#dbeafe" 
                  stroke="#3b82f6" 
                  strokeWidth="2"
                  opacity="0.6"
                />
                
                <circle cx="400" cy="280" r="120" fill="white" opacity="0.8" stroke="#60a5fa" strokeWidth="2"/>
                
                <g id="buildings">
                  <rect x="340" y="210" width="30" height="40" fill="none" stroke="#3b82f6" strokeWidth="1.5" opacity="0.7"/>
                  <rect x="345" y="215" width="8" height="8" fill="none" stroke="#3b82f6" strokeWidth="1"/>
                  <rect x="357" y="215" width="8" height="8" fill="none" stroke="#3b82f6" strokeWidth="1"/>
                  
                  <rect x="450" y="200" width="35" height="50" fill="none" stroke="#3b82f6" strokeWidth="1.5" opacity="0.7"/>
                  <rect x="455" y="205" width="10" height="10" fill="none" stroke="#3b82f6" strokeWidth="1"/>
                  
                  <rect x="520" y="240" width="40" height="45" fill="none" stroke="#3b82f6" strokeWidth="1.5" opacity="0.7"/>
                  
                  <rect x="280" y="310" width="32" height="38" fill="none" stroke="#3b82f6" strokeWidth="1.5" opacity="0.7"/>
                </g>
                
                <g id="roads">
                  <path d="M 200 300 Q 350 250, 500 280" stroke="#93c5fd" strokeWidth="3" fill="none" opacity="0.5"/>
                  <path d="M 300 200 Q 400 270, 450 320" stroke="#93c5fd" strokeWidth="3" fill="none" opacity="0.5"/>
                </g>
                
                <text x="400" y="290" textAnchor="middle" fill="#1e40af" fontSize="11" fontWeight="600" letterSpacing="2">
                  RANGE AL KHAIMAH
                </text>
                <text x="400" y="305" textAnchor="middle" fill="#3b82f6" fontSize="9" letterSpacing="1">
                  AL MARJAN ISLAND
                </text>
                
                <g id="labels">
                  <rect x="560" y="175" width="110" height="24" fill="white" stroke="#e5e7eb" strokeWidth="1" rx="2"/>
                  <text x="615" y="192" textAnchor="middle" fill="#1f2937" fontSize="11" fontWeight="500">
                    Island Heights
                  </text>
                  
                  <rect x="545" y="240" width="130" height="24" fill="white" stroke="#e5e7eb" strokeWidth="1" rx="2"/>
                  <text x="610" y="257" textAnchor="middle" fill="#1f2937" fontSize="11" fontWeight="500">
                    The Beach Vista
                  </text>
                  
                  <rect x="220" y="305" width="140" height="24" fill="white" stroke="#e5e7eb" strokeWidth="1" rx="2"/>
                  <text x="290" y="322" textAnchor="middle" fill="#1f2937" fontSize="11" fontWeight="500">
                    The Beach House
                  </text>
                  
                  <rect x="500" y="380" width="170" height="24" fill="white" stroke="#e5e7eb" strokeWidth="1" rx="2"/>
                  <text x="585" y="397" textAnchor="middle" fill="#1f2937" fontSize="11" fontWeight="500">
                    The Beach Residences
                  </text>
                  
                  <rect x="580" y="470" width="100" height="24" fill="white" stroke="#e5e7eb" strokeWidth="1" rx="2"/>
                  <text x="630" y="487" textAnchor="middle" fill="#1f2937" fontSize="11" fontWeight="500">
                    Wynn Resorts
                  </text>
                </g>
                
                <circle cx="615" cy="187" r="3" fill="#3b82f6" opacity="0.6"/>
                <circle cx="610" cy="252" r="3" fill="#3b82f6" opacity="0.6"/>
                <circle cx="290" cy="317" r="3" fill="#3b82f6" opacity="0.6"/>
                <circle cx="585" cy="392" r="3" fill="#3b82f6" opacity="0.6"/>
                <circle cx="630" cy="482" r="3" fill="#3b82f6" opacity="0.6"/>
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default RangeDevelopments;
