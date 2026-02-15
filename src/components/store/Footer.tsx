import React, { useState } from 'react';
import { Mail, MapPin, Phone, Facebook, Twitter, Instagram, Youtube, CreditCard, Shield, Truck, RotateCcw } from 'lucide-react';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const footerLinks = {
    shop: [
      { name: 'All Products', href: '#' },
      { name: 'Electronics', href: '#' },
      { name: 'Fashion', href: '#' },
      { name: 'Home & Living', href: '#' },
      { name: 'Sports & Outdoors', href: '#' },
      { name: 'New Arrivals', href: '#' },
      { name: 'Sale', href: '#' }
    ],
    support: [
      { name: 'Contact Us', href: '#' },
      { name: 'FAQs', href: '#' },
      { name: 'Shipping Info', href: '#' },
      { name: 'Returns & Exchanges', href: '#' },
      { name: 'Size Guide', href: '#' },
      { name: 'Track Order', href: '#' }
    ],
    company: [
      { name: 'About Us', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Press', href: '#' },
      { name: 'Sustainability', href: '#' },
      { name: 'Affiliate Program', href: '#' }
    ],
    legal: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Cookie Policy', href: '#' },
      { name: 'Accessibility', href: '#' }
    ]
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' }
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Trust Badges */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-indigo-600/20 rounded-xl">
                <Truck className="w-6 h-6 text-indigo-400" />
              </div>
              <div>
                <h4 className="font-semibold text-white text-sm">Free Shipping</h4>
                <p className="text-xs text-gray-400">On orders over $100</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-indigo-600/20 rounded-xl">
                <RotateCcw className="w-6 h-6 text-indigo-400" />
              </div>
              <div>
                <h4 className="font-semibold text-white text-sm">Easy Returns</h4>
                <p className="text-xs text-gray-400">30-day return policy</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-indigo-600/20 rounded-xl">
                <Shield className="w-6 h-6 text-indigo-400" />
              </div>
              <div>
                <h4 className="font-semibold text-white text-sm">Secure Payment</h4>
                <p className="text-xs text-gray-400">100% secure checkout</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-indigo-600/20 rounded-xl">
                <CreditCard className="w-6 h-6 text-indigo-400" />
              </div>
              <div>
                <h4 className="font-semibold text-white text-sm">Flexible Payment</h4>
                <p className="text-xs text-gray-400">Multiple options available</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {/* Brand & Newsletter */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-4">
              LUXE
            </h2>
            <p className="text-gray-400 text-sm mb-6 max-w-sm">
              Discover premium products curated for modern living. Quality meets style in every item we offer.
            </p>
            
            {/* Newsletter */}
            <div className="mb-6">
              <h4 className="font-semibold text-white mb-3">Subscribe to our newsletter</h4>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <div className="relative flex-1">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-indigo-600 text-white rounded-lg font-medium text-sm hover:bg-indigo-700 transition-colors whitespace-nowrap"
                >
                  {subscribed ? 'Subscribed!' : 'Subscribe'}
                </button>
              </form>
              {subscribed && (
                <p className="text-green-400 text-xs mt-2">Thank you for subscribing!</p>
              )}
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="p-2.5 bg-gray-800 rounded-lg text-gray-400 hover:text-white hover:bg-indigo-600 transition-all duration-200"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Shop</h4>
            <ul className="space-y-2">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-indigo-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-400">123 Commerce St, New York, NY 10001</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                <a href="tel:+18001234567" className="text-sm text-gray-400 hover:text-white transition-colors">
                  1-800-123-4567
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                <a href="mailto:support@luxe.com" className="text-sm text-gray-400 hover:text-white transition-colors">
                  support@luxe.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              © 2026 LUXE. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              {footerLinks.legal.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm text-gray-500 hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
            {/* Payment Icons */}
            <div className="flex items-center gap-2">
              <div className="px-2 py-1 bg-gray-800 rounded text-xs font-medium text-gray-400">VISA</div>
              <div className="px-2 py-1 bg-gray-800 rounded text-xs font-medium text-gray-400">MC</div>
              <div className="px-2 py-1 bg-gray-800 rounded text-xs font-medium text-gray-400">AMEX</div>
              <div className="px-2 py-1 bg-gray-800 rounded text-xs font-medium text-gray-400">PayPal</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
