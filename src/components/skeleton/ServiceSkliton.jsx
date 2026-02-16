import React from 'react';

const ServiceSkeleton = () => {
  return (
    <div className="max-w-[280px] rounded-xl overflow-hidden bg-white shadow-md border border-gray-100 font-sans animate-pulse">
      
      {/* Card Header Skeleton */}
      <div className="flex justify-between items-center px-3 py-2.5 bg-gradient-to-r from-gray-300 to-gray-200">
        <div className="w-8 h-8 bg-gray-400 rounded-full"></div>
        <div className="w-20 h-5 bg-gray-400 rounded-full"></div>
      </div>
      
      {/* Image Skeleton */}
      <div className="w-full h-[140px] bg-gray-200 border-b border-gray-100"></div>
      
      {/* Card Body Skeleton */}
      <div className="p-3 space-y-3">
        {/* Title Skeleton */}
        <div className="h-5 bg-gray-200 rounded w-3/4"></div>
        
        {/* Age Group Badge Skeleton */}
        <div className="h-6 bg-gray-200 rounded-full w-24"></div>
        
        {/* Description Lines Skeleton */}
        <div className="space-y-2">
          <div className="h-3 bg-gray-200 rounded w-full"></div>
          <div className="h-3 bg-gray-200 rounded w-5/6"></div>
        </div>
        
        {/* Price Section Skeleton */}
        <div className="bg-gray-100 p-2.5 rounded-lg">
          <div className="flex items-baseline gap-1">
            <div className="h-4 bg-gray-200 rounded w-8"></div>
            <div className="h-6 bg-gray-200 rounded w-16"></div>
            <div className="h-4 bg-gray-200 rounded w-12"></div>
          </div>
        </div>
      </div>
      
      {/* Button Skeleton */}
      <div className="px-3 pb-3">
        <div className="w-full h-10 bg-gray-300 rounded-lg"></div>
      </div>
    </div>
  );
};

export default ServiceSkeleton;