import React from 'react'
import bgimg from '../../../public/bannerimg.png'
import Image from 'next/image'
const Banner = () => {
  return (
    <div>
        <Image className='w-full sm:h-[200px] md:h-[400px]' width={300} height={300} src={bgimg} alt="" />
    </div>
  )
}

export default Banner