import React from 'react';
    import { LucideIcon } from 'lucide-react';

    interface FeatureCardProps {
      icon: LucideIcon;
      title: string;
      description: string;
    }

    const FeatureCard: React.FC<FeatureCardProps> = ({ icon: Icon, title, description }) => {
      return (
        <div className="bg-red-900/50 backdrop-blur-sm border border-red-800 rounded-lg p-6 hover:bg-red-900/70 transition-all duration-300">
          <div className="flex items-center justify-center w-12 h-12 bg-red-700 rounded-lg mb-4">
            <Icon className="h-6 w-6 text-red-100" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
          <p className="text-red-200 text-sm">{description}</p>
        </div>
      );
    };

    export default FeatureCard;