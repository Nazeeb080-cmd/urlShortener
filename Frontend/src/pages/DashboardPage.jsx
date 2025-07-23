import React from 'react'
import UrlForm from '../Components/UrlForm'
import Navbar from '../Components/Navbar'

const DashboardPage = () => {
  return (
    <div className='p-3 pt-5 min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 '>
        <Navbar/>
        <UrlForm/>
    </div>
  )
}

export default DashboardPage
