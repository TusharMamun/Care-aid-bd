
import Banner from '@/components/Home/Banner'
import HomeService from '@/components/Home/HomeService'
import React from 'react'

const Home = () => {
  return (
    <div>
<section>
<Banner></Banner>
</section>
<section className='my-5'>
  <HomeService/>
</section>

    </div>
  )
}

export default Home