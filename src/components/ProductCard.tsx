import React from 'react';
    import { ShoppingCart } from 'lucide-react';

    interface ProductCardProps {
      name: string;
      price: string;
      description: string;
      features: string[];
      onPurchase: () => void;
    }

    const ProductCard: React.FC<ProductCardProps> = ({ name, price, description, features, onPurchase }) => {
      return (
        <div className="bg-red-900/50 backdrop-blur-sm border border-red-800 rounded-lg p-6 hover:bg-red-900/70 transition-all duration-300">
          <div className="mb-4">
            <h3 className="text-xl font-bold text-white mb-2">{name}</h3>
            <p className="text-red-200 text-sm mb-4">{description}</p>
            <div className="text-2xl font-bold text-red-400 mb-4">{price} LTC</div>
          </div>

          <div className="mb-6">
            <h4 className="text-sm font-semibold text-red-100 mb-2">Features:</h4>
            <ul className="space-y-1">
              {features.map((feature, index) => (
                <li key={index} className="text-red-200 text-sm flex items-center">
                  <span className="w-1.5 h-1.5 bg-red-400 rounded-full mr-2"></span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <button
            onClick={onPurchase}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Purchase</span>
          </button>
        </div>
      );
    };

    export default ProductCard;