import React from 'react'
import { assets } from '../../assets/assets'
import { Link } from 'react-router-dom';
import { useAppContext } from '../../Context/AppContext';



const NavebarOwner = () => {
  const {user} = useAppContext();
  return (
    <div className='flex items-center justify-between px-6 md:px-6 py-4 text-gray-500 border-b border-borderColor relative transition-all'>
      <Link to='/'>
        <img src={assets.logo} alt="" className='h-7' />
        <p>Welcome, {user?.name || "Owner"}</p>
      </Link>
      
    </div>
  )
}

export default NavebarOwner;
