import React from 'react'
import MobileMenu from './partials/MobileMenu'

export default function Layout({ children }) {
  return (
    <div>
        <MobileMenu/>
        <div className='bg-red-500 p-10'>
            {children}
        </div>
      
    </div>
  )
}
