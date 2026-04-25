import React from 'react'
import { FaLocationDot } from "react-icons/fa6";
import { IoIosCall } from "react-icons/io";
import { MdEmail } from "react-icons/md";
import { RiSendPlaneFill } from "react-icons/ri";
function Contact() {
  return (
    <div>
      <h3 className='text-center text-2xl font-bold mt-10'>CONTACT</h3>
      <p className='indent-8 text-justify mx-20 mt-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio inventore placeat nemo voluptatem iure, iste asperiores quia amet sint, similique corrupti praesentium delectus nesciunt odit
laudantium. Beatae repudiandae amet odit! Lorem ipsum dolor sit amet, consectetur adipisicing elit. Soluta, doloremque ullam itaque atque totam quasi molestias cumque ducimus fuga
voluptate suscipit vel distinctio omnis voluptates obcaecati quidem quas iure? Facere?</p>
<div className='flex justify-evenly mt-10'>
 <div className='flex'>
    <FaLocationDot /><p>123 Main Street, Apl 4B,
  Anytown, CA 91234</p>
 </div>
<div className='flex'><IoIosCall /><p>+9164534372</p></div>
<div className='flex'>
  <MdEmail />
  <p>books@gmail.com</p>
</div>
</div>
<div className='grid grid-cols-2 gap-10 p-20'>
<div className='pl-10 pr-10 bg-gray-400 rounded'>
  <h3 className='font-semibold text-center mt-5 text-white'>Sent Me Message</h3>
  <input className='w-full mt-10 p-2 text-gray-500 bg-white rounded border-white' type="text" placeholder='Name' name="" id="" />
    <input className='w-full mt-10 p-2 text-gray-500 bg-white rounded border-white' type="text" placeholder='Email ID' name="" id="" />
    <textarea className='w-full mt-10 text-gray-500 bg-white rounded border-white' placeholder='Message' name="" id=""></textarea>
    <button className='bg-black text-white flex gap-3 w-full mt-5 pl-70 rounded p-2 mb-10'>Send <RiSendPlaneFill />
</button>
</div>
<div class="w-130 h-100 rounded-lg overflow-hidden shadow-lg">
  <iframe
    class="w-full h-full border-0"
    src="https://www.google.com/maps?q=Trichur,Kerala&output=embed"
    allowfullscreen=""
    loading="lazy">
  </iframe>
</div>
</div>
    </div>
    
  )
}

export default Contact
