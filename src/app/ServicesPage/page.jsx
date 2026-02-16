import React from 'react'

import { getServiceData } from '@/actions/Server/service';
import ServiceCard from '@/components/Home/ServiceCard';

// import service from '@/Data/ServiceData.json';

const ServicePage=async () => {
  const service = (await getServiceData()) || []
   const serializedServices = JSON.parse(JSON.stringify(service));

  return (
    <div className='p-5'>

<div className='grid lg:grid-cols-4 md:grid-cols-3 gap-3'>
{serializedServices.map((srv) => (
   <ServiceCard key={srv.id} service={srv}></ServiceCard>
        ))}
</div>

    </div>
  )
}

export default ServicePage