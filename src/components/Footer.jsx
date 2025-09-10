import React from 'react'
import hospital1 from "../assets/hospital.jpg"

const Footer = () => {
  return (
    <div className='md:mx-10'>
        <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm '>
             
             <div>
                 <img className='h-15 mb-5' src={hospital1} alt="" />
                 <p className='w-full md:w-2/3 text-gray-600 leading-6'>
                       Jagannath Gupta Institute of Medical Sciences and Hospital (JIMSH) is a private medical college and multi-specialty hospital located in Budge Budge, Kolkata. It was established in 2016 and is affiliated with the West Bengal University of Health Sciences.
                        Website: jimsh.org
                        Contact: +91 33-6611 2222 / contact@jimsh.org
                 </p>
             </div>

             <div>
                 <p className='text-xl font-medium mb-5'>COMPANY</p>
                 <ul className='flex flex-col gap-2 text-gray-600'>
                    <li>Home</li>
                    <li>Contact us</li>
                    <li>About us</li>
                    <li>Privacy policy</li>
                 </ul>
             </div>

             <div>
                 <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                 <ul className='flex flex-col gap-2 text-gray-600'>
                    <li>+91 9507469552</li>
                    <li>abhimanyukrbeldari7@gmail.com</li>
                 </ul>
             </div>
        </div>
        <div>
            <hr />
            <p className='py-5 text-sm text-center'>Copyright 2025@ Hospital - All Right Reserved</p>
        </div>
    </div>
  )
}

export default Footer