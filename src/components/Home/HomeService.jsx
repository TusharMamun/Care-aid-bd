import React from 'react'

import ServiceCard from './ServiceCard'
import { getServiceData } from '@/actions/Server/service'

// import service from '@/Data/ServiceData.json';

const HomeService=async () => {
  const service = (await getServiceData()) || []
   const Services = JSON.parse(JSON.stringify(service));
const serializedServices = Services.slice(0,8)
  return (
    <div className='p-5'>
<h1 className='text-center text-4xl font-bold mb-10'>Our Latest Service</h1>
<div className='grid lg:grid-cols-4 md:grid-cols-3 gap-3'>
{serializedServices.map((srv) => (
   <ServiceCard key={srv.id} service={srv}></ServiceCard>
        ))}
</div>

    </div>
  )
}

export default HomeService