import React, { useState } from 'react';
import { Plus, ArrowLeft, ArrowRight, HelpCircle } from 'lucide-react';

// TabsWidget Component


// GalleryWidget Component
export default function GalleryWidget  ()  {
    const [images, setImages] = useState([
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop'
    ]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [showInput, setShowInput] = useState(false);
    const [newImageUrl, setNewImageUrl] = useState('');
  
    const handlePrevious = () => {
      setCurrentIndex((prev) => Math.max(0, prev - 1));
    };
  
    const handleNext = () => {
      setCurrentIndex((prev) => Math.min(images.length - 3, prev + 1));
    };
  
    const handleAddImage = () => {
      if (newImageUrl.trim()) {
        setImages([...images, newImageUrl.trim()]);
        setNewImageUrl('');
        setShowInput(false);
      }
    };
  
    const visibleImages = images.slice(currentIndex, currentIndex + 3);
  
    return (
      <div className="bg-[#363C43] rounded-[18px] shadow-[5px_5px_10px_rgba(0,0,0,0.5)] relative">
        {/* Question Icon - Top Left */}
        <div className="absolute top-4 left-4">
          <button className="w-6 h-6 flex items-center justify-center rounded-full bg-[#171717] text-[#A3ADB2] hover:text-gray-400 transition-colors shadow-inner">
            <HelpCircle size={14} />
          </button>
        </div>
  
        {/* Header */}
        <div className="px-6 pt-14 pb-5">
          <div className="flex items-center justify-between">
            <button className="bg-[#171717] text-white px-6 py-3 rounded-[18px] text-[18px] font-semibold hover:bg-[#1f1f1f] transition-colors shadow-md">
              Gallery
            </button>
            <div className="flex items-center gap-6">
              <button
                onClick={() => setShowInput(!showInput)}
                className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white px-5 py-[10px] rounded-full text-[12px] font-semibold tracking-wide transition-all shadow-[4px_5px_10px_2px_rgba(0,0,0,0.5)] hover:shadow-[4px_5px_15px_3px_rgba(0,0,0,0.6)]"
              >
                <Plus size={14} strokeWidth={3} />
                ADD IMAGE
              </button>
              <div className="flex gap-4">
                <button
                  onClick={handlePrevious}
                  disabled={currentIndex === 0}
                  className="p-3 rounded-full bg-gradient-to-b from-[#303439] to-[#161718] text-[#6F787C] hover:text-white transition-all shadow-[4px_5px_10px_2px_rgba(0,0,0,0.5)] hover:shadow-[4px_5px_15px_3px_rgba(0,0,0,0.6)] disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <ArrowLeft size={18} strokeWidth={2.5} />
                </button>
                <button
                  onClick={handleNext}
                  disabled={currentIndex >= images.length - 3}
                  className="p-3 rounded-full bg-gradient-to-b from-[#303439] to-[#161718] text-[#6F787C] hover:text-white transition-all shadow-[4px_5px_10px_2px_rgba(0,0,0,0.5)] hover:shadow-[4px_5px_15px_3px_rgba(0,0,0,0.6)] disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <ArrowRight size={18} strokeWidth={2.5} />
                </button>
              </div>
            </div>
          </div>
        </div>
  
        {/* Add Image Input */}
        {showInput && (
          <div className="px-6 pb-4 flex gap-2">
            <input
              type="text"
              value={newImageUrl}
              onChange={(e) => setNewImageUrl(e.target.value)}
              placeholder="Enter image URL"
              className="flex-1 px-4 py-2 bg-[#171717] text-white rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              onKeyPress={(e) => e.key === 'Enter' && handleAddImage()}
            />
            <button
              onClick={handleAddImage}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors"
            >
              Add
            </button>
          </div>
        )}
  
        {/* Gallery Grid */}
        <div className="px-6 pb-6">
          <div className="grid grid-cols-3 gap-5">
            {visibleImages.map((img, idx) => (
              <div
                key={currentIndex + idx}
                className="aspect-square rounded-[24px] overflow-hidden hover:rotate-[-2deg] transition-all duration-300 hover:scale-105"
                style={{
                  filter: 'grayscale(100%)',
                  transition: 'filter 0.3s ease, transform 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.filter = 'grayscale(0%)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.filter = 'grayscale(100%)';
                }}
              >
                <img
                  src={img}
                  alt={`Gallery ${currentIndex + idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
  
        {/* Bottom Section */}
        <div className="px-6 pb-5">
          <div className="h-[4px] bg-gradient-to-r from-transparent via-[#3E444A] to-transparent rounded-full mb-4"></div>
          
          {/* Grid Icon */}
          <div className="flex items-center gap-4">
            <div className="grid grid-cols-3 gap-[2px] w-7 h-7">
              <div className="w-[7px] h-[7px] bg-[#4A4E54] rounded-sm"></div>
              <div className="w-[7px] h-[7px] bg-[#4A4E54] rounded-sm"></div>
              <div className="w-[7px] h-[7px] bg-[#4A4E54] rounded-sm"></div>
              <div className="w-[7px] h-[7px] bg-[#4A4E54] rounded-sm"></div>
              <div className="w-[7px] h-[7px] bg-[#4A4E54] rounded-sm"></div>
              <div className="w-[7px] h-[7px] bg-[#4A4E54] rounded-sm"></div>
            </div>
          </div>
        </div>
      </div>
    );
  };