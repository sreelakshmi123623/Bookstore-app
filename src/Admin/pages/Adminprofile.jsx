import React from 'react'
import Adminheader from '../components/Adminheader'
import Adminsidebar from '../components/Adminsidebar'

function Adminprofile() {
  return (
    <>
      <Adminheader />
      <div className='md:grid grid-cols-5 gap-2'>
        <div className='col-span-1'>
          <Adminsidebar />
        </div>
        <div className='col-span-4 p-10'>
          <h1 className='text-3xl font-bold text-center my-5'>Settings</h1>
          <div className='md:grid grid-cols-2 gap-5 mx-5 items-center'>
            <div>
              <p className='text-justify '>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptate, veniam fugiat quasi quia, eius quos placeat ut facere repellat quisquam amet harum nobis pariatur aut, ipsa officiis ipsum voluptatem. Incidunt. Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolores quibusdam facere expedita vero illo nobis similique nostrum esse magni numquam ea, ducimus recusandae. Possimus aut maiores est repudiandae ratione consequuntur? Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sequi id illum, in, temporibus, asperiores nisi beatae laboriosam numquam consequatur magnam maiores quis incidunt officiis fuga nam non. Aspernatur, deleniti nam!</p>
              <p className='text-justify mt-5'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sint omnis, a reiciendis pariatur officia, eos reprehenderit, itaque numquam necessitatibus molestias placeat? Rem natus earum nulla id aliquam harum pariatur consectetur. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Velit sint, quia, nulla quibusdam placeat possimus labore sed, quasi tenetur nam distinctio sit porro soluta cum consequatur atque sunt laborum est.</p>
            </div>
            <div className='rounded bg-blue-100 p-10 flex justify-center items-center flex-col mt-10  md:mt-0'>
              <label htmlFor="adminpic">
                <input type="file" name='' id='bookimage' className='hidden' />
                <img style={{ width: '200px', height: '200px', borderRadius: '50%' }} src="https://img.freepik.com/premium-vector/man-character_665280-46970.jpg" alt="admin pic" />
              </label>
              <div className='mb-3 w-full mt-20'>
                <input type="text" placeholder='Username' className='p-2 bg-white border border-gray-200 text-black w-full rounded placeholder-gray-600' />
              </div>
              <div className='mb-3 w-full '>
                <input type="text" placeholder='Password' className='p-2 bg-white border border-gray-200 text-black w-full rounded placeholder-gray-600' />
              </div>
              <div className='mb-3 w-full'>
                <input type="text" placeholder='Confirm Password' className='p-2 bg-white border border-gray-200 text-black w-full rounded placeholder-gray-600' />
              </div>
              <div className='my-3 mt-5 w-full flex justify-evenly'>
                <button className='bg-red-800 text-white px-4 py-2 rounded hover:border hover:bg-white hover:text-black'>RESET</button>
                <button className='bg-green-800 text-white px-4 py-2 rounded hover:border hover:bg-white hover:text-black'>UPDATE</button>

              </div>
            </div>
          </div>
        </div>

      </div>
    </>
  )
}

export default Adminprofile
