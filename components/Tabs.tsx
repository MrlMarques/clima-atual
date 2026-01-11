
import React from 'react';
import { ActiveTab } from '../types';
import { tabDetails } from '../constants';

interface TabsProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

const Tabs: React.FC<TabsProps> = ({ activeTab, setActiveTab }) => {
  return (
    <nav className="sticky bottom-0 bg-black/20 border-t border-white/20 backdrop-blur-sm">
      <div className="flex justify-around">
        {(Object.keys(tabDetails) as ActiveTab[]).map((tabName) => {
          const { icon: Icon, color } = tabDetails[tabName];
          const isActive = activeTab === tabName;
          const inactiveClasses = 'text-gray-300';
          
          return (
            <button
              key={tabName}
              onClick={() => setActiveTab(tabName)}
              className={`flex flex-col items-center justify-center w-full py-3 transition-colors duration-300 ease-in-out ${isActive ? '' : inactiveClasses}`}
              style={isActive ? { color, borderTop: `2px solid ${color}` } : {}}
            >
              <Icon className={`w-6 h-6 mb-1`} />
              <span className="text-xs font-bold">{tabName}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default Tabs;
