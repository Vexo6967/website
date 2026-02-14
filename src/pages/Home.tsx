import React from 'react';
    import { Link } from 'react-router-dom';
    import { Shield, Zap, DollarSign, ArrowRight } from 'lucide-react';
    import Header from '../components/Header';
    import Footer from '../components/Footer';
    import FeatureCard from '../components/FeatureCard';

    export default function Home() {
      const features = [
        {
          icon: Shield,
          title: 'Undetected',
          description: 'Advanced anti-detection technology keeps you safe from bans and detection systems.'
        },
        {
          icon: Zap,
          title: 'Optimized',
          description: 'High-performance code ensures smooth gameplay with minimal system impact.'
        },
        {
          icon: DollarSign,
          title: 'Cheap',
          description: 'Affordable lifetime access with no recurring fees or hidden costs.'
        }
      ];

      return (
        <div className="min-h-screen bg-gradient-to-br from-red-950 via-red-900 to-black">
          <Header />
          
          <main>
            {/* Hero Section */}
            <section className="relative py-20 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto text-center">
                <div className="mb-8">
                  <Shield className="h-16 w-16 text-red-400 mx-auto mb-6" />
                  <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                    Premium Roblox
                    <span className="text-red-400 block">External Tools</span>
                  </h1>
                  <p className="text-xl text-red-200 max-w-3xl mx-auto mb-8">
                    Experience the ultimate Roblox enhancement with our undetected, optimized, and affordable external tools.
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    to="/store"
                    className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-lg transition-colors flex items-center justify-center space-x-2"
                  >
                    <span>Get Started</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/dashboard"
                    className="border border-red-600 text-red-400 hover:bg-red-600 hover:text-white font-bold py-3 px-8 rounded-lg transition-colors"
                  >
                    Dashboard
                  </Link>
                </div>
              </div>
            </section>

            {/* Features Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    Why Choose Us?
                  </h2>
                  <p className="text-red-200 text-lg max-w-2xl mx-auto">
                    Our tools are built with cutting-edge technology to provide the best experience possible.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {features.map((feature, index) => (
                    <FeatureCard
                      key={index}
                      icon={feature.icon}
                      title={feature.title}
                      description={feature.description}
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-red-900/30">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  Ready to Get Started?
                </h2>
                <p className="text-red-200 text-lg mb-8">
                  Join thousands of satisfied users and experience the difference.
                </p>
                <Link
                  to="/store"
                  className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-12 rounded-lg transition-colors inline-flex items-center space-x-2"
                >
                  <span>Browse Store</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
            </section>
          </main>

          <Footer />
        </div>
      );
    }