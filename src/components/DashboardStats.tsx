import React from 'react';
    import { Key, Clock, Shield, Download } from 'lucide-react';

    interface StatsCardProps {
      icon: React.ReactNode;
      title: string;
      value: string;
      description: string;
    }

    const StatsCard: React.FC<StatsCardProps> = ({ icon, title, value, description }) => (
      <div className="bg-red-900/50 backdrop-blur-sm border border-red-800 rounded-lg p-6">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className="flex items-center justify-center w-8 h-8 bg-red-700 rounded-lg">
              {icon}
            </div>
          </div>
          <div className="ml-4">
            <h3 className="text-sm font-medium text-red-200">{title}</h3>
            <p className="text-2xl font-bold text-white">{value}</p>
            <p className="text-xs text-red-300">{description}</p>
          </div>
        </div>
      </div>
    );

    const DashboardStats = () => {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            icon={<Key className="h-4 w-4 text-red-100" />}
            title="Active Keys"
            value="1"
            description="Lifetime access"
          />
          <StatsCard
            icon={<Clock className="h-4 w-4 text-red-100" />}
            title="Last Login"
            value="Now"
            description="Current session"
          />
          <StatsCard
            icon={<Shield className="h-4 w-4 text-red-100" />}
            title="Status"
            value="Active"
            description="All systems operational"
          />
          <StatsCard
            icon={<Download className="h-4 w-4 text-red-100" />}
            title="Downloads"
            value="0"
            description="Available soon"
          />
        </div>
      );
    };

    export default DashboardStats;