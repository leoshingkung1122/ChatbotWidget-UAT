import React from 'react';
import DashboardHeader from './DashboardHeader';
import ProcessVisualization from './ProcessVisualization';
import ChatWidget from './ChatWidget';

interface MainContentProps {
  children?: React.ReactNode;
  showChatWidget?: boolean;
}

const MainContent: React.FC<MainContentProps> = ({ 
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

export default MainContent;
