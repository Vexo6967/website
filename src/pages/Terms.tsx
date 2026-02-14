import React from 'react';
    import Header from '../components/Header';
    import Footer from '../components/Footer';

    export default function Terms() {
      return (
        <div className="min-h-screen bg-gradient-to-br from-red-950 via-red-900 to-black">
          <Header />
          
          <main className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="bg-red-900/50 backdrop-blur-sm border border-red-800 rounded-lg p-8">
                <h1 className="text-3xl font-bold text-white mb-8">Terms of Service</h1>
                
                <div className="space-y-6 text-red-200">
                  <section>
                    <h2 className="text-xl font-semibold text-white mb-3">Coming Soon</h2>
                    <p>Use Meku to generate content for this page</p>
                  </section>
                </div>
              </div>
            </div>
          </main>

          <Footer />
        </div>
      );
    }