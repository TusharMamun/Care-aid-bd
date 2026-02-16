"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import React from 'react'

const Navilinks = ({href,children}) => {
 const path=usePathname()
  return (
 <Link className={`${path.startsWith(href) && "text-2xl font-bold"} font-medium`} href={href}>{children}</Link>
  )
}

export default Navilinks