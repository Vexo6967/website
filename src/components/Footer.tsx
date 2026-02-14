import React from 'react';
    import { Link } from 'react-router-dom';
    import { Shield } from 'lucide-react';

    const Footer = () => {
      return (
        <footer className="bg-red-950 border-t border-red-800">
          <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center space-x-2 mb-4">
                  <Shield className="h-8 w-8 text-red-400" />
                  <span className="text-xl font-bold text-white">RobloxExternal</span>
                </div>
                <p className="text-red-200 text-sm max-w-md">
                  Premium Roblox external tools with undetected, optimized, and affordable solutions.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-red-100 tracking-wider uppercase mb-4">
                  Quick Links
                </h3>
                <ul className="space-y-2">
                  <li>
                    <Link to="/store" className="text-red-300 hover:text-white text-sm transition-colors">
                      Store
                    </Link>
                  </li>
                  <li>
                    <Link to="/dashboard" className="text-red-300 hover:text-white text-sm transition-colors">
                      Dashboard
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-red-100 tracking-wider uppercase mb-4">
                  Legal
                </h3>
                <ul className="space-y-2">
                  <li>
                    <Link to="/terms" className="text-red-300 hover:text-white text-sm transition-colors">
                      Terms of Service
                    </Link>
                  </li>
                  <li>
                    <Link to="/privacy" className="text-red-300 hover:text-white text-sm transition-colors">
                      Privacy Policy
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-red-800">
              <p className="text-red-400 text-sm text-center">
                © 2026 RobloxExternal. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      );
    };

    export default Footer;