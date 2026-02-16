import { getSingledata } from '@/actions/Server/service';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const Page = async ({ params }) => {
  const { id } = await params;
  const servicesdata = await getSingledata(id);

  // If no data found
  if (!servicesdata || Object.keys(servicesdata).length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center">
        <div className="text-center bg-white/80 backdrop-blur-md p-12 rounded-3xl shadow-2xl max-w-md mx-4 border border-amber-100">
          <div className="text-7xl mb-6 animate-bounce">😕</div>
          <h2 className="text-3xl font-bold text-gray-800 mb-3">Oops! Service Not Found</h2>
          <p className="text-gray-600 mb-8">The service you're looking for might have moved or doesn't exist.</p>
          <Link 
            href="/services" 
            className="inline-block bg-gradient-to-r from-amber-500 to-orange-500 text-white px-8 py-4 rounded-full font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            ← Back to Services
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Top Navigation Bar */}
      <div className="bg-white/70 backdrop-blur-md sticky top-0 z-20 border-b border-slate-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link 
              href="/ServicesPage" 
              className="flex items-center gap-2 text-slate-600 hover:text-amber-600 transition-colors group"
            >
              <span className="text-2xl group-hover:-translate-x-1 transition-transform">←</span>
              <span className="font-medium">Back to Services</span>
            </Link>
            <div className="flex items-center gap-3">
              <span className="bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-medium">
                {servicesdata.category}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Hero Section */}
        <div className="relative mb-12">
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Icon Circle */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full blur-2xl opacity-30 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-amber-400 to-orange-500 w-32 h-32 md:w-40 md:h-40 rounded-2xl rotate-12 hover:rotate-0 transition-all duration-500 shadow-2xl flex items-center justify-center">
                <span className="text-6xl md:text-7xl transform -rotate-12 hover:rotate-0 transition-all duration-500">
                  {servicesdata.icon}
                </span>
              </div>
            </div>

            {/* Title Section */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-800 mb-4 leading-tight">
                {servicesdata.title}
              </h1>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                <span className="bg-slate-200 text-slate-700 px-4 py-2 rounded-full text-sm font-medium">
                  👥 {servicesdata.age_group}
                </span>
                <span className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium">
                  ⭐ Trusted Service
                </span>
              </div>
            </div>

            {/* Price Tag */}
            <div className="bg-gradient-to-br from-amber-500 to-orange-500 p-6 rounded-3xl text-white shadow-2xl transform hover:scale-105 transition-all duration-300">
              <span className="text-sm opacity-90">Starting from</span>
              <div className="text-4xl font-black">${servicesdata.price?.amount}</div>
              <div className="text-sm opacity-90">/{servicesdata.price?.period}</div>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Gallery */}
            <div className="grid grid-cols-2 gap-4">
              <div className="relative h-80 rounded-3xl overflow-hidden group col-span-2 md:col-span-1">
                <Image
                  src={servicesdata.image || "https://images.pexels.com/photos/3771096/pexels-photo-3771096.jpeg?auto=compress"}
                  alt={servicesdata.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-all duration-700"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
              </div>
              <div className="relative h-80 rounded-3xl overflow-hidden hidden md:block">
                <Image
                  src="https://images.pexels.com/photos/8612949/pexels-photo-8612949.jpeg?auto=compress"
                  alt="Service in action"
                  fill
                  className="object-cover hover:scale-110 transition-all duration-700"
                />
              </div>
            </div>

            {/* Description Card */}
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-slate-100">
              <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-3">
                <span className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-400 rounded-xl flex items-center justify-center text-white text-xl">
                  📝
                </span>
                About This Service
              </h2>
              <p className="text-slate-600 leading-relaxed text-lg">
                {servicesdata.description}
              </p>
            </div>

            {/* Features Section */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-8 border border-amber-100">
              <h2 className="text-2xl font-bold text-slate-800 mb-6">What's Included</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { icon: '🎯', text: 'Professional guidance' },
                  { icon: '⭐', text: 'Certified instructors' },
                  { icon: '🕒', text: 'Flexible timing' },
                  { icon: '📍', text: 'Convenient location' },
                ].map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 bg-white/60 backdrop-blur-sm p-4 rounded-xl">
                    <span className="text-2xl">{feature.icon}</span>
                    <span className="font-medium text-slate-700">{feature.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Booking Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-3xl shadow-xl p-6 sticky top-24">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white py-4 px-6 rounded-xl font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2">
                  <span>📅</span> Book Appointment
                </button>
                <button className="w-full border-2 border-amber-500 text-amber-600 py-4 px-6 rounded-xl font-semibold hover:bg-amber-50 transition-all duration-300 flex items-center justify-center gap-2">
                  <span>💬</span> Chat with Us
                </button>
                <button className="w-full bg-slate-100 text-slate-700 py-4 px-6 rounded-xl font-semibold hover:bg-slate-200 transition-all duration-300 flex items-center justify-center gap-2">
                  <span>📞</span> Call Now
                </button>
              </div>
            </div>

            {/* Service Info Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl shadow-lg p-5 text-center hover:shadow-xl transition-all duration-300">
                <div className="text-3xl mb-2">⏱️</div>
                <h4 className="font-semibold text-slate-800">Duration</h4>
                <p className="text-sm text-slate-600">Flexible</p>
              </div>
              <div className="bg-white rounded-2xl shadow-lg p-5 text-center hover:shadow-xl transition-all duration-300">
                <div className="text-3xl mb-2">👥</div>
                <h4 className="font-semibold text-slate-800">Group Size</h4>
                <p className="text-sm text-slate-600">1-on-1 Available</p>
              </div>
              <div className="bg-white rounded-2xl shadow-lg p-5 text-center hover:shadow-xl transition-all duration-300">
                <div className="text-3xl mb-2">📍</div>
                <h4 className="font-semibold text-slate-800">Location</h4>
                <p className="text-sm text-slate-600">Online/In-person</p>
              </div>
              <div className="bg-white rounded-2xl shadow-lg p-5 text-center hover:shadow-xl transition-all duration-300">
                <div className="text-3xl mb-2">💳</div>
                <h4 className="font-semibold text-slate-800">Payment</h4>
                <p className="text-sm text-slate-600">Secure Options</p>
              </div>
            </div>

            {/* Testimonial */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-6 text-white">
              <div className="text-amber-400 text-4xl mb-2">"</div>
              <p className="text-slate-300 mb-4">Amazing service! My child absolutely loved it. Highly recommended!</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center text-white font-bold">
                  SP
                </div>
                <div>
                  <p className="font-semibold">Sarah Parker</p>
                  <p className="text-sm text-slate-400">Parent</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-12 text-center text-slate-500 text-sm">
          <p>Service Code: {servicesdata.id} • Trusted by 1000+ families</p>
        </div>
      </div>
    </div>
  );
};

export default Page;