import ServiceSkeleton from '@/components/skeleton/ServiceSkliton';
import React from 'react';

const Loading = () => {
  return (
    <div className='grid md:grid-cols-3 gap-5'>
      {Array.from({ length: 9 }).map((_, index) => (
        <ServiceSkeleton key={index} />
      ))}
    </div>
  );
};

export default Loading;