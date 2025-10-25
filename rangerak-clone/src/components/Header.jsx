import { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const navigationItems = [
    {
      title: 'About',
      items: [
        { name: 'Our Story', href: '/about' },
        { name: 'Partnerships', href: '/ellington' },
        { name: 'Our Team', href: '/our-team' }
      ]
    },
    {
      title: 'Developments',
      items: [
        { name: 'The Beach Vista', href: '/the-beach-vista' },
        { name: 'The Beach Residences', href: '/the-beach-residences' },
        { name: 'Island Heights', href: '/island-heights' },
        { name: 'The Beach House', href: '/the-beach-house' }
      ]
    },
    {
      title: 'Resorts',
      items: [
        { name: 'Island Heights', href: '/island-heights' },
        { name: 'The Beach Vista', href: '/the-beach-vista' },
        { name: 'The Beach Residences', href: '/the-beach-residences' },
        { name: 'The Beach House', href: '/the-beach-house' }
      ]
    }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gray-700/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <a href="/" className="flex flex-col">
            <div className="text-2xl font-bold tracking-wider text-white">
              RANGE
            </div>
            <div className="text-xs tracking-widest text-gray-300 -mt-1">
              RAS AL KHAIMAH
            </div>
          </a>

          <nav className="hidden lg:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <div
                key={item.title}
                className="relative group"
                onMouseEnter={() => setActiveDropdown(item.title)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="flex items-center space-x-1 text-white hover:text-gray-300 transition-colors py-2">
                  <span className="text-sm">{item.title}</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                
                {activeDropdown === item.title && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-md shadow-xl py-2">
                    {item.items.map((subItem) => (
                      <a
                        key={subItem.name}
                        href={subItem.href}
                        className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        {subItem.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            
            <a href="/luxury-villas" className="text-white hover:text-gray-300 transition-colors text-sm">
              Luxury Villas
            </a>
            <a href="/blog" className="text-white hover:text-gray-300 transition-colors text-sm">
              Media Centre
            </a>
            <a 
              href="/contact-us" 
              className="px-6 py-2 border border-white/80 text-white hover:bg-white hover:text-gray-800 transition-all rounded-full text-sm"
            >
              Get in Touch
            </a>
          </nav>

          <button
            className="lg:hidden p-2 text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-700">
            <nav className="space-y-4">
              {navigationItems.map((item) => (
                <div key={item.title} className="space-y-2">
                  <div className="font-medium text-white text-sm">{item.title}</div>
                  <div className="pl-4 space-y-2">
                    {item.items.map((subItem) => (
                      <a
                        key={subItem.name}
                        href={subItem.href}
                        className="block text-gray-300 hover:text-white transition-colors text-sm"
                      >
                        {subItem.name}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
              
              <a href="/luxury-villas" className="block text-white text-sm">
                Luxury Villas
              </a>
              <a href="/blog" className="block text-white text-sm">
                Media Centre
              </a>
              <a href="/contact-us" className="block text-white text-sm">
                Get in Touch
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
