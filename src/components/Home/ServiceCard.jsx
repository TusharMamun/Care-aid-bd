"use client";
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';

const ServiceCard = ({ service }) => {
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    console.log("card click");
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleViewDetails = () => {
    // This function is intentionally empty - just a placeholder
    console.log("View details clicked");
    // You can add your navigation logic here later
    // For example: router.push(`/services/${service.id}`)
  };

  return (
    <>
      <div className="max-w-[280px] rounded-xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 font-sans">
        
        {/* Card Header */}
        <div className="flex justify-between items-center px-3 py-2.5 bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white">
          <span className="text-xl">{service.icon}</span>
          <span className="bg-white/20 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wide">
            {service.category}
          </span>
        </div>
        
        {/* Service Image - Fixed Next.js Image Component */}
        <div className="relative w-full h-[140px] border-b border-gray-100">
          <Image
            src={service.image || "https://images.pexels.com/photos/4641826/pexels-photo-4641826.jpeg?w=600&auto=compress"}
            alt={service.image_alt || "Care service image"}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
            priority={false}
            loading="lazy"
          />
        </div>
        
        {/* Card Body */}
        <div className="p-3">
          <h3 className="text-base font-bold text-gray-900 mb-1.5 leading-tight line-clamp-1">
            {service.title}
          </h3>
          
          {/* Age Group Badge */}
          <span className="inline-block bg-gray-100 px-2.5 py-1 rounded-full text-[11px] font-medium text-gray-700 mb-2">
            👥 {service.age_group}
          </span>
          
          {/* Description */}
          <p className="text-xs text-gray-600 leading-relaxed mb-3 line-clamp-2">
            {service.description}
          </p>
          
          {/* Price Section */}
          <div className="bg-gray-50 p-2.5 rounded-lg flex items-baseline gap-1">
            <span className="text-xs font-medium text-gray-600">
              {service.price.currency}
            </span>
            <span className="text-xl font-extrabold text-gray-900">
              ${service.price.amount}
            </span>
            <span className="text-xs text-gray-500 ml-0.5">
              /{service.price.period}
            </span>
          </div>
        </div>
        
        {/* Card Footer - Now with two buttons */}
        <div className="px-3 pb-3 space-y-2">
          {/* View Details Button */}

<Link   href={`/ServicesPage/${service._id}`}  >        <button 
            className="w-full py-2 px-4 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-200 border-2 border-[#667eea] text-[#667eea] hover:bg-[#667eea] hover:text-white"
            onClick={handleViewDetails}
          >
            <span>🔍</span> View Details
          </button></Link>
          
          {/* Add to Cart Button */}
          <button 
            className={`w-full py-2.5 px-4 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-200 ${
              isAdded 
                ? 'bg-green-500 shadow-sm shadow-green-500/30' 
                : 'bg-gradient-to-r from-[#667eea] to-[#764ba2] shadow-sm shadow-[#667eea]/30 hover:shadow-md hover:scale-[1.01]'
            } text-white`}
            onClick={handleAddToCart}
            disabled={isAdded}
          >
            {isAdded ? (
              <>✅ Added!</>
            ) : (
              <>Book Now</>
            )}
          </button>
        </div>
      </div>
    </>
  );
};

export default ServiceCard;