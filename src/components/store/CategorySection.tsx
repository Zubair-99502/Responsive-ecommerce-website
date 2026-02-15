import React from 'react';
import { Laptop, Shirt, Home, Dumbbell, ArrowRight } from 'lucide-react';

interface CategorySectionProps {
  onCategorySelect: (category: string) => void;
}

const CategorySection: React.FC<CategorySectionProps> = ({ onCategorySelect }) => {
  const categories = [
    {
      name: 'Electronics',
      icon: Laptop,
      description: 'Latest tech gadgets',
      color: 'from-blue-500 to-indigo-600',
      bgColor: 'bg-blue-50',
      count: 4
    },
    {
      name: 'Fashion',
      icon: Shirt,
      description: 'Trendy apparel',
      color: 'from-pink-500 to-rose-600',
      bgColor: 'bg-pink-50',
      count: 4
    },
    {
      name: 'Home',
      icon: Home,
      description: 'Home essentials',
      color: 'from-amber-500 to-orange-600',
      bgColor: 'bg-amber-50',
      count: 4
    },
    {
      name: 'Sports',
      icon: Dumbbell,
      description: 'Fitness & outdoor',
      color: 'from-green-500 to-emerald-600',
      bgColor: 'bg-green-50',
      count: 4
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Shop by Category
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Browse our carefully curated collections across different categories
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category) => (
            <button
              key={category.name}
              onClick={() => onCategorySelect(category.name)}
              className={`group relative ${category.bgColor} rounded-2xl p-6 md:p-8 text-left hover:shadow-xl transition-all duration-300 overflow-hidden`}
            >
              {/* Background Gradient on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              
              <div className="relative z-10">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <category.icon className="w-7 h-7 text-white" />
                </div>
                
                <h3 className="text-lg md:text-xl font-bold text-gray-900 group-hover:text-white transition-colors mb-1">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-500 group-hover:text-white/80 transition-colors mb-3">
                  {category.description}
                </p>
                <div className="flex items-center text-sm font-medium text-gray-600 group-hover:text-white transition-colors">
                  {category.count} Products
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
