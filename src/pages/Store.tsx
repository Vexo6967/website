import React, { useState } from 'react';
    import { toast } from 'react-toastify';
    import Header from '../components/Header';
    import Footer from '../components/Footer';
    import ProductCard from '../components/ProductCard';

    export default function Store() {
      const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
      const [paymentAddress] = useState('LQmH7WWVU5QVM6vPhi55bfsahjS4ZYuXNz');

      const products = [
        {
          id: 'premium',
          name: 'Premium Package',
          price: '0.05',
          description: 'Complete access to all premium features with lifetime support.',
          features: [
            'Lifetime access',
            'All premium features',
            'Priority support',
            'Regular updates',
            'HWID reset included'
          ]
        },
        {
          id: 'basic',
          name: 'Basic Package',
          price: '0.03',
          description: 'Essential features for casual users.',
          features: [
            'Lifetime access',
            'Basic features',
            'Standard support',
            'Regular updates'
          ]
        }
      ];

      const handlePurchase = (productId: string) => {
        setSelectedProduct(productId);
        const product = products.find(p => p.id === productId);
        if (product) {
          toast.info(`Please send ${product.price} LTC to: ${paymentAddress}`, {
            autoClose: 10000
          });
        }
      };

      return (
        <div className="min-h-screen bg-gradient-to-br from-red-950 via-red-900 to-black">
          <Header />
          
          <main className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                  Choose Your Package
                </h1>
                <p className="text-red-200 text-lg max-w-2xl mx-auto">
                  Select the perfect package for your needs. All purchases include lifetime access.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    name={product.name}
                    price={product.price}
                    description={product.description}
                    features={product.features}
                    onPurchase={() => handlePurchase(product.id)}
                  />
                ))}
              </div>

              {selectedProduct && (
                <div className="bg-red-900/50 backdrop-blur-sm border border-red-800 rounded-lg p-6 max-w-2xl mx-auto">
                  <h3 className="text-xl font-bold text-white mb-4">Payment Instructions</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-red-200 mb-2">
                        Send Litecoin to this address:
                      </label>
                      <div className="bg-red-950 border border-red-800 rounded p-3">
                        <code className="text-red-100 text-sm break-all">{paymentAddress}</code>
                      </div>
                    </div>
                    <div className="text-sm text-red-300">
                      <p>• Minimum 1 confirmation required</p>
                      <p>• Your key will be generated automatically after payment confirmation</p>
                      <p>• Check your dashboard for key delivery</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </main>

          <Footer />
        </div>
      );
    }