import { useState } from 'react';
import { Menu, X, Zap } from 'lucide-react';
import { SafeImage } from '@/components/ui/safe-image';
export const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navItems = [{
    label: 'Features',
    href: '#features'
  }, {
    label: 'How It Works',
    href: '#how-it-works'
  }, {
    label: 'Community',
    href: '#community'
  }, {
    label: 'About',
    href: '#about'
  }];
  return <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-electric-blue/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div className="flex items-center">
            <SafeImage
              src="/lovable-uploads/21fb771b-0934-45d4-b2a1-1bc1ea36e197.png"
              alt="SPiR Logo"
              className="h-10 sm:h-12 md:h-14 w-auto object-contain"
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-muted-foreground hover:text-electric-blue transition-colors font-medium"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-electric-blue hover:text-aqua transition-colors">
              Sign In
            </button>
            <button className="btn-hero px-6 py-2">
              Get Early Access
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 rounded-lg hover:bg-secondary/50 transition-colors" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6 text-electric-blue" /> : <Menu className="w-6 h-6 text-electric-blue" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && <div className="md:hidden border-t border-electric-blue/20 py-4 animate-fade-in">
            <div className="space-y-4">
              {navItems.map(item => <a key={item.label} href={item.href} className="block text-muted-foreground hover:text-electric-blue transition-colors px-2 py-1" onClick={() => setIsMenuOpen(false)}>
                  {item.label}
                </a>)}
              <div className="border-t border-border pt-4 space-y-2">
                <button className="block w-full text-left text-electric-blue px-2 py-1">
                  Sign In
                </button>
                <button className="btn-hero w-full">
                  Get Early Access
                </button>
              </div>
            </div>
          </div>}
      </div>
    </nav>;
};