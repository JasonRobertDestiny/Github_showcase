import { useState } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isHomePage = location.pathname === '/';

  const navigation = isHomePage ? [
    { name: 'Home', to: 'hero', isScroll: true },
    { name: 'Projects', to: 'projects', isScroll: true },
    { name: 'Skills', to: 'skills', isScroll: true },
    { name: 'About', to: 'about', isScroll: true },
    { name: 'Contact', to: 'contact', isScroll: true },
  ] : [
    { name: 'Home', to: '/', isScroll: false },
    { name: 'Showcase', to: '/showcase', isScroll: false },
  ];

  const handleNavClick = () => {
    setIsOpen(false);
  };

  const handleScrollLink = (to: string) => {
    if (isHomePage) {
      const element = document.getElementById(to);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsOpen(false);
  };

  return (
    <header className="fixed top-0 w-full z-50 glass border-b border-white/10">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <RouterLink to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-github-blue to-purple-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">JR</span>
              </div>
              <span className="text-xl font-bold gradient-text">JasonRobert</span>
            </RouterLink>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              item.isScroll && isHomePage ? (
                <button
                  key={item.name}
                  onClick={() => handleScrollLink(item.to)}
                  className="text-gray-300 hover:text-white cursor-pointer transition-colors duration-200"
                >
                  {item.name}
                </button>
              ) : (
                <RouterLink
                  key={item.name}
                  to={item.to}
                  className={`text-gray-300 hover:text-white cursor-pointer transition-colors duration-200 ${
                    location.pathname === item.to ? 'text-github-blue' : ''
                  }`}
                >
                  {item.name}
                </RouterLink>
              )
            ))}
          </div>

          {/* Mobile Menu */}
          <div className="flex items-center space-x-4">
            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors duration-200"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <XMarkIcon className="w-5 h-5 text-gray-300" />
              ) : (
                <Bars3Icon className="w-5 h-5 text-gray-300" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4">
            <div className="flex flex-col space-y-2">
              {navigation.map((item) => (
                item.isScroll && isHomePage ? (
                  <button
                    key={item.name}
                    onClick={() => handleScrollLink(item.to)}
                    className="text-gray-300 hover:text-white cursor-pointer transition-colors duration-200 py-2 text-left"
                  >
                    {item.name}
                  </button>
                ) : (
                  <RouterLink
                    key={item.name}
                    to={item.to}
                    onClick={handleNavClick}
                    className={`text-gray-300 hover:text-white cursor-pointer transition-colors duration-200 py-2 ${
                      location.pathname === item.to ? 'text-github-blue' : ''
                    }`}
                  >
                    {item.name}
                  </RouterLink>
                )
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}