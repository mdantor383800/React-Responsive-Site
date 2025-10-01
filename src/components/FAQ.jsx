import React, { useState } from 'react'
import data from '../data/data'

const FAQ = () => {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id));
  return (
    <div className='max-w-[1400px] mx-6 xl:mx-auto bg-white rounded px-4'>
      <h1 className='text-2xl text-center font-semibold mt-20 pt-8'>Frequently asked questions</h1>
      <div className='mt-15 pb-8'>
        {data.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id}>
              <button
                onClick={() => toggle(item.id)}
                className='w-full font-semibold text-left px-4 py-3 flex items-center justify-between'
              >
                {item.question}
                <span>{isOpen ? "−" : "+"}</span>
              </button>
            
              {isOpen && (
                <div className="px-4 pb-3 text-gray-700">{item.answer}</div>

              )}
              <div  className="w-full h-px bg-gray-300 my-4"></div>
            </div>
            

          
          )
          
        })}
        
      </div>
    </div>
  )
}

export default FAQ