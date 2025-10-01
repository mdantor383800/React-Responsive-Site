import React from 'react'

const GetInTouch = () => {
  return (
    <div className='max-w-[1400px] mx-6 mb-10 py-10 xl:mx-auto mt-30 bg-white rounded  flex items-center justify-center'>
      <div className='w-[700px]  bg-blue-500 rounded-[20px] md:rounded-[15px] xl:rounded-[12px] shadow-md py-8 mx-6 my-5'>
        <h1 className='text-3xl text-center text-white font-semibold'>
            Get In Touch
        </h1>
        <p className='mt-8 text-center mx-4 text-white'>
           Contact us now to enquire our plumbing services, whether you have a commercial project that requires support, or a domestic plumbing task that needs the attention of a trusted professional.
        </p>
        <div className='flex items-center justify-center mt-10'>
            <button className='mx-4 px-4 py-1 bg-white text-blue-500 rounded font-semibold'>Book a Professional Plumber <span className='text-xl'>&rarr;</span></button>
        </div>
        
       </div> 
    </div>
  )
}

export default GetInTouch