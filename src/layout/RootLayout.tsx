import React from 'react'
import { Outlet } from 'react-router-dom'
import NavbarComponent from '../components/NavbarComponent'
const RootLayout = () => {
    return (
        <>
            <NavbarComponent />
            <div className='flex justify-center items-center h-screen  '>

                <Outlet />
            </div>
        </>
    )
}
export default RootLayout