import React, { useEffect } from 'react'
import NavebarOwner from '../../components/owner/NavebarOwner'
import Sidebar from '../../components/owner/Sidebar'
import { Outlet } from 'react-router-dom'
import { useAppContext } from '../../Context/AppContext'
const Layout = () => {

  const {isOwner, navigate} = useAppContext()

  useEffect(()=>{
    if(!isOwner){
      navigate('/')
    }    
  },[isOwner])
  return (
    <div className='flex flex-col'>
      <NavebarOwner />
      <div className='flex'>
        <Sidebar />
        <Outlet />
      </div>
    </div>
  )
}

export default Layout
