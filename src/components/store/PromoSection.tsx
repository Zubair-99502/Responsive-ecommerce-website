import React from 'react';
import { ArrowRight, Percent, Clock, Gift } from 'lucide-react';

interface PromoSectionProps {
  onShopNow: () => void;
}

const PromoSection: React.FC<PromoSectionProps> = ({ onShopNow }) => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Main Promo */}
          <div className="relative bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-8 lg:p-12 overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full translate-y-1/2 -translate-x-1/2" />
            </div>
            
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 rounded-full text-white text-sm font-medium mb-4">
                <Percent className="w-4 h-4" />
                Limited Time Offer
              </div>
              
              <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                Spring Sale
                <span className="block text-amber-300">Up to 40% Off</span>
              </h3>
              
              <p className="text-white/80 mb-6 max-w-sm">
                Refresh your style with our exclusive spring collection. Premium quality at unbeatable prices.
              </p>
              
              <button
                onClick={onShopNow}
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-indigo-600 rounded-full font-semibold hover:bg-gray-100 transition-colors"
              >
                Shop the Sale
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Secondary Promos */}
          <div className="grid gap-6">
            {/* Flash Sale */}
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-6 flex items-center gap-6">
              <div className="p-4 bg-white/20 rounded-2xl">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-bold text-white mb-1">Flash Sale</h4>
                <p className="text-white/80 text-sm mb-2">Ends in 24 hours</p>
                <button
                  onClick={onShopNow}
                  className="text-white font-semibold text-sm hover:underline inline-flex items-center gap-1"
                >
                  Shop Now <ArrowRight className="w-3 h-3" />
                </button>
              </div>
              <div className="text-right">
                <div className="text-4xl font-bold text-white">25%</div>
                <div className="text-white/80 text-sm">OFF</div>
              </div>
            </div>

            {/* Free Gift */}
            <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl p-6 flex items-center gap-6">
              <div className="p-4 bg-white/20 rounded-2xl">
                <Gift className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-bold text-white mb-1">Free Gift</h4>
                <p className="text-white/80 text-sm mb-2">On orders over $150</p>
                <button
                  onClick={onShopNow}
                  className="text-white font-semibold text-sm hover:underline inline-flex items-center gap-1"
                >
                  Learn More <ArrowRight className="w-3 h-3" />
                </button>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-white">$30</div>
                <div className="text-white/80 text-sm">VALUE</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoSection;
