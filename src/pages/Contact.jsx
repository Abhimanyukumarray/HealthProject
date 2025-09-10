import React from 'react'
import contactimg from '../assets/contactimg.jpg'

const Contact = () => {
  return (
    <div>
        <div className='text-center text-2xl pt-10 text-gray-500'>
          <p>CONTACT <span class='text-gray-700 font-semibold' >US</span></p>
        </div>

        <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28 text-sm'>
            <img className='w-full md:max-w-[360px]' src={contactimg} alt="" />

            <div className='flex flex-col justify-center items-start gap-6'>
              <p className='font-semibold text-lg text-gray-600'>OUR OFFICE</p>
              <p className='text-gray-500'>JIMSH (Jagannath Gupta Institute of Medical Sciences & Hospital) <br/>  K.P Mondal Road, Buita, Nishchintapur, Budge Budge <br/> Kolkata – 700137, West Bengal, India</p>
              <p className='text-gray-500'>Pho: 91 9903396230 <br/> Email: contact@jimsh.org</p>
              <p className='font-semibold text-lg text-gray-600'>Careers at Hospital</p>
              <p className='text-gray-500'>Join our mission to improve lives through exceptional healthcare. <br/> Explore open positions and become a part of our growing team.</p>
              <button className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500'>Explore jobs</button>
            </div>
        </div>
    </div>
  )
}

export default Contact