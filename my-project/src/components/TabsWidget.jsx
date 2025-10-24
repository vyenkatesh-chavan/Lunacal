import React, { useState } from 'react';
import { Plus, ArrowLeft, ArrowRight, HelpCircle } from 'lucide-react';

// TabsWidget Component
export default function TabsWidget()  {
  const [activeTab, setActiveTab] = useState('recommended');

  const tabs = [
    { id: 'about', label: 'About Me' },
    { id: 'experiences', label: 'Experiences' },
    { id: 'recommended', label: 'Recommended' }
  ];

  const content = {
    about: "Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now.\n\nI was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years with my wife Tiffany and my 4 year old twin daughters - Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9-10 AM.",
    experiences: "Over the past 3 years at Salesforce, I've worked with 50+ enterprise clients, helping them increase their sales efficiency by 35% on average.\n\nI specialize in CRM optimization, sales automation, and team training. Previously, I worked at Microsoft for 2 years in business development.",
    recommended: "Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now.\n\nI was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calender is usually blocked between 9-10 AM. This is a..."
  };

  return (
    <div className="bg-[#363C43] rounded-[18px] shadow-[5px_5px_10px_rgba(0,0,0,0.5)] relative">
      {/* Question Icon - Top Left */}
      <div className="absolute top-4 left-4">
        <button className="w-6 h-6 flex items-center justify-center rounded-full bg-[#171717] text-[#A3ADB2] hover:text-gray-400 transition-colors shadow-inner">
          <HelpCircle size={14} />
        </button>
      </div>

      {/* Tabs */}
      <div className="px-6 pt-14 pb-4">
        <div className="flex gap-1 bg-[#171717] rounded-[20px] p-[6px]">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 px-5 py-3 rounded-[16px] text-[15px] font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-[#28292F] text-white shadow-[8px_8px_12px_rgba(0,0,0,0.6),-4px_-4px_8px_rgba(255,255,255,0.02)]'
                  : 'text-[#A3ADB2] hover:text-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="px-8 pb-6">
        <div className="text-[#969696] text-[15px] leading-[1.6] max-h-[175px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent">
          {content[activeTab]}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="px-6 pb-5">
        <div className="h-[4px] bg-gradient-to-r from-transparent via-[#3E444A] to-transparent rounded-full mb-4"></div>
        
        {/* Grid Icon - Left Aligned */}
        <div className="grid grid-cols-3 gap-[3px] w-fit">
          <div className="w-[9px] h-[9px] bg-[#4A4E54] rounded-[2px]"></div>
          <div className="w-[9px] h-[9px] bg-[#4A4E54] rounded-[2px]"></div>
          <div className="w-[9px] h-[9px] bg-[#4A4E54] rounded-[2px]"></div>
          <div className="w-[9px] h-[9px] bg-[#4A4E54] rounded-[2px]"></div>
          <div className="w-[9px] h-[9px] bg-[#4A4E54] rounded-[2px]"></div>
          <div className="w-[9px] h-[9px] bg-[#4A4E54] rounded-[2px]"></div>
        </div>
      </div>
    </div>
  );
};
