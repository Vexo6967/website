import React, { useState } from 'react';
    import { Download, RotateCcw, Key, Settings } from 'lucide-react';
    import { toast } from 'react-toastify';
    import Header from '../components/Header';
    import Footer from '../components/Footer';
    import DashboardStats from '../components/DashboardStats';

    export default function Dashboard() {
      const [userKeys] = useState([
        {
          id: '1',
          key: 'RBXEXT-XXXX-XXXX-XXXX-XXXX',
          type: 'Premium',
          status: 'Active',
          createdAt: '2026-01-01',
          hwid: 'HWID-12345'
        }
      ]);

      const handleDownload = () => {
        toast.info('Download coming soon!');
      };

      const handleHwidReset = () => {
        toast.info('HWID reset coming soon!');
      };

      return (
        <div className="min-h-screen bg-gradient-to-br from-red-950 via-red-900 to-black">
          <Header />
          
          <main className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="mb-8">
                <h1 className="text-4xl font-bold text-white mb-2">Dashboard</h1>
                <p className="text-red-200">Manage your keys and downloads</p>
              </div>

              <DashboardStats />

              {/* Quick Actions */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <button
                  onClick={handleDownload}
                  className="bg-red-900/50 backdrop-blur-sm border border-red-800 rounded-lg p-6 hover:bg-red-900/70 transition-all duration-300 text-left"
                >
                  <div className="flex items-center justify-center w-12 h-12 bg-red-700 rounded-lg mb-4">
                    <Download className="h-6 w-6 text-red-100" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">Download</h3>
                  <p className="text-red-200 text-sm">Get the latest version</p>
                </button>

                <button
                  onClick={handleHwidReset}
                  className="bg-red-900/50 backdrop-blur-sm border border-red-800 rounded-lg p-6 hover:bg-red-900/70 transition-all duration-300 text-left"
                >
                  <div className="flex items-center justify-center w-12 h-12 bg-red-700 rounded-lg mb-4">
                    <RotateCcw className="h-6 w-6 text-red-100" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">HWID Reset</h3>
                  <p className="text-red-200 text-sm">Reset your hardware ID</p>
                </button>

                <div className="bg-red-900/50 backdrop-blur-sm border border-red-800 rounded-lg p-6">
                  <div className="flex items-center justify-center w-12 h-12 bg-red-700 rounded-lg mb-4">
                    <Settings className="h-6 w-6 text-red-100" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">Settings</h3>
                  <p className="text-red-200 text-sm">Configure your preferences</p>
                </div>
              </div>

              {/* Keys Section */}
              <div className="bg-red-900/50 backdrop-blur-sm border border-red-800 rounded-lg p-6">
                <div className="flex items-center mb-6">
                  <Key className="h-6 w-6 text-red-400 mr-2" />
                  <h2 className="text-xl font-bold text-white">Your Keys</h2>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-red-800">
                        <th className="text-left py-3 px-4 text-red-200 font-medium">Key</th>
                        <th className="text-left py-3 px-4 text-red-200 font-medium">Type</th>
                        <th className="text-left py-3 px-4 text-red-200 font-medium">Status</th>
                        <th className="text-left py-3 px-4 text-red-200 font-medium">Created</th>
                        <th className="text-left py-3 px-4 text-red-200 font-medium">HWID</th>
                      </tr>
                    </thead>
                    <tbody>
                      {userKeys.map((key) => (
                        <tr key={key.id} className="border-b border-red-800/50">
                          <td className="py-3 px-4">
                            <code className="text-red-100 bg-red-950 px-2 py-1 rounded text-sm">
                              {key.key}
                            </code>
                          </td>
                          <td className="py-3 px-4 text-white">{key.type}</td>
                          <td className="py-3 px-4">
                            <span className="bg-green-600 text-white px-2 py-1 rounded-full text-xs">
                              {key.status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-red-200">{key.createdAt}</td>
                          <td className="py-3 px-4">
                            <code className="text-red-300 text-sm">{key.hwid}</code>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </main>

          <Footer />
        </div>
      );
    }