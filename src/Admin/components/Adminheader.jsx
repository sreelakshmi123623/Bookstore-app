import React from 'react'

function Adminheader() {
  return (
    <>
      <div className='flex justify-between items-center p-3 md:px-20'>
        {/* logo */}
       
          <div className='flex '>
          <img 
          width={"90px"}
          height={"40px"}
          src="https://img.freepik.com/premium-vector/books-white-background-vector-illustration-flat-style_757539-81.jpg" 
          alt="logo" />  
          <h1 className='text-3xl font-bold md:flex justify-center items-center' > BOOK STORE</h1>
        </div>

        {/* logout block */}
        <button className='border border-black rounded px-3 py-2 ms-3 hover:bg-black hover:text-white'>
          {" "}
          Logout{" "}
        </button>
      </div>
      <div className='w-full p-3 bg-black text-white'>
      <p>Welcome,  Admin! You're all set to manage and monitor the system. Let’s get to work!</p>
      </div>
    </>
  )
}

export default Adminheader
