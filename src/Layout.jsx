import React from 'react'
import MobileMenu from './partials/MobileMenu'

export default function Layout({ children }) {
  return (
    <div>
        <MobileMenu/>
        {children}
    </div>
  )
}
