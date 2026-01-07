import React from 'react';
import DashboardHeader from '../components/DashboardHeader';
import ProcessVisualization from '../components/ProcessVisualization';
import ChatWidget from '../components/ChatWidget';

interface DashboardProps {
  children?: React.ReactNode;
  showChatWidget?: boolean;
}

const Dashboard: React.FC<DashboardProps> = ({ 
  children,
  showChatWidget = true 
}) => {
  return (
    <div className="flex-1 relative flex flex-col p-8 overflow-auto">
      {children ? (
        children
      ) : (
        <>
          <DashboardHeader />
          <ProcessVisualization />
        </>
      )}

      {/* Floating Chat Widget */}
      {showChatWidget && <ChatWidget />}
    </div>
  );
};

export default Dashboard;
