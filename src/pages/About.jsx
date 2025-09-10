import React from 'react'
import aboutimg from '../assets/aboutimg.jpg'

const About = () => {
  return (
    <div>
        <div className='text-center text-2xl pt-10 text-gray-500'>
          <p>ABOUT <span className='text-gray-700 font-medium'>US</span></p>
        </div>

        <div className='my-10 flex flex-col md:flex-row gap-12'>
          <img className='w-full md:max-w-[360px]' src={aboutimg} alt="" />
          <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'>
            <p>
              We are dedicated to making healthcare accessible, efficient, and stress-free for everyone. 
              Our platform connects patients with highly qualified doctors and healthcare professionals, allowing seamless appointment booking at their convenience. 
              With a user-friendly interface and real-time availability, patients can easily choose the right doctor and time slot based on their needs.
            </p>
            <p>
              Our mission is to bridge the gap between patients and quality healthcare by using smart technology. We aim to reduce waiting times, eliminate confusion, 
              and ensure timely medical attention through a secure and transparent appointment process.
            </p>
            <p className='text-gray-900'>Our Version</p>
            <p>
              At our core, we believe that healthcare should be simple, accessible, and personalized. Our version of a modern appointment system puts the patient first—eliminating unnecessary delays, 
              reducing paperwork, and enhancing the overall care experience. By combining technology with compassion, we aim to create a system where every individual gets timely access to medical care without stress or confusion. 
              We envision a future where booking a doctor is as easy as a few taps on your screen.
            </p>
          </div>
        </div>

        <div className='text-xl my-4'>
          <p>WHY <span className='text-gray-700 font-semibold'>CHOOSE US</span></p>
        </div>

        <div className='flex flex-col md:flex-row mb-20'>
            <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-blue-500 hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
              <b>Efficency:</b>
              <p>Streamedlined appointement scheduling that fits into your busy lifestyle.</p>
            </div>

            <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-blue-500 hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
                <b>Conveniences:</b>
                <p>Access to a network of trusted healthcare professionls in your area.</p>
            </div>

            <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-blue-500 hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
                <b>Personalization:</b>
                <p>Tailored recommendatations and remainders to help you stay on the top of yours health.</p>
            </div>
        </div>
    </div>
  )
}

export default About