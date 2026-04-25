import React, { useContext, useEffect, useState } from 'react'
import Header from '../components/Header'
import { IoIosSearch } from "react-icons/io";
import { FaArrowRight } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { SiChemex } from "react-icons/si";
import { toast, ToastContainer } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { getHomeBookAPI } from '../../services/allAPI';
import { searchContext } from '../../ContexAPI/ShareContex';

function Home() {

// const[searchKey,setSearchKey]=useState("")
const{searchKey,setSearchKey}=useContext(searchContext)

const navigate=useNavigate()
const[homeBooks,setHomeBooks]=useState([])

useEffect(()=>{
  getHomeBooks()
},[])

const handleSeaarch=()=>{
  if(!searchKey){
    toast.warning("Please input Book title here!!")

  }else if(!sessionStorage.getItem("token")){
    toast.warning("Please Login!!")
    setTimeout(()=>{
      navigate('/login')
    },2000);
  }else if(sessionStorage.getItem("token")&& searchKey){
    navigate('/all-book')
  }else{
    toast.error("Something went wrong!!")
  }
}

//for the home book display part
const getHomeBooks=async()=>{
  const result = await getHomeBookAPI()
  if(result.status==200){
    setHomeBooks(result.data)
  }else{
    console.log(result);
    
  }
}
console.log(homeBooks);


  return (
    <div>
      <Header />
      <div className='w-full bg-zinc-400 h-[280px] text-center'>
        <h2 className='text-center text-white font-semibold text-3xl' style={{ paddingTop: "65px" }}>Wonderfull Gifts</h2>
        <p className='text-center text-white  text-lg ' style={{ paddingTop: "5px" }}>Give Your Family And Freinds A Book</p>
        {/* <input type="text" placeholder='Search Books' style={{marginTop:"30px"}}  className='p-3 rounded-full border-white text-sm text-gray-400 w-80 ' /><IoIosSearch /> */}
        <div className="relative flex justify-center" >
          <input onChange={e=>setSearchKey(e.target.value)} style={{ marginTop: "30px" }}
            type="text"
            placeholder="Search Books"
            className="p-2 pl-10 rounded-full border border-white text-md text-gray-900 w-80"
          />
<button>
            <IoIosSearch onClick={handleSeaarch}  className="absolute left-[300px] hover:text-black sm:left-[480px] md:left-[890px] top-9 text-gray-500 text-2xl" />
  
</button>        </div>
      </div>

      <div className='mt-10'>
        <h3 className='text-center mt-9 text-2xl font-semibold'>NEW ARRIVALS</h3>
        <h2 className='text-center mt-3 mb-10 font-semibold'>Explore Our Latest Collection</h2>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4' >
         {homeBooks?.length>0?homeBooks?.map(book=>( <div key={book?._id} className='border h-100 rounded w-80 p-5 m-5'>
            <img src={book?.imageUrl} className='w-full h-60' alt="book" />
            <h4 className='text-center font-semibold text-lg mt-3  text-blue-500'>{book?.author}</h4>
            <h4 className='text-center font-semibold text-lg'>{book?.title}</h4>
            <h4 className='text-center font-semibold'>₹{book?.discountPrice}</h4>
          </div>)):<p className='font-bold'>Loading....</p>}

          {/* dummy books */}
          {/* <div className='border w-80 p-5 m-5'>
            <img src="https://tse1.mm.bing.net/th/id/OIP.oW2mKTP2yohaMtjw2O01RwHaHa?w=626&h=626&rs=1&pid=ImgDetMain&o=7&rm=3" alt="" />
            <h4 className='text-center  mt-3  text-blue-500'>demoo..</h4>
            <h4 className='text-center'>demoo..</h4>
            <h4 className='text-center'>$10</h4>
          </div>
          <div className='border w-80 p-5 m-5'>
            <img src="https://tse3.mm.bing.net/th/id/OIP.9Em0DqznHZLrTtln5nL8vgHaHa?w=626&h=626&rs=1&pid=ImgDetMain&o=7&rm=3" alt="" />
            <h4 className='text-center  mt-3  text-blue-500'>demoo..</h4>
            <h4 className='text-center'>demoo..</h4>
            <h4 className='text-center'>$8</h4>
          </div>
          <div className='border w-80 p-5 m-5'>
            <img src="https://tse1.mm.bing.net/th/id/OIP.juKN3AZ3nkFr-Z_EKQ6-iAHaHa?w=1000&h=1000&rs=1&pid=ImgDetMain&o=7&rm=3" alt="" />
            <h4 className='text-center mt-3 text-blue-500'>demoo..</h4>
            <h4 className='text-center'>demoo..</h4>
            <h4 className='text-center'>$50</h4>
          </div> */}

        </div>
        <div className='text-center mt-10'>
          <button className='bg-blue-800  w-30 p-2 rounded hover:text-black hover:border hover:bg-white text-white'>Explore More</button>
        </div>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 mt-38'>
        <div className='text-center'>
          <h3 className='font-semibold mt-15'>FEATURED AUTHORS</h3>
          <h2 className='text-2xl font-semibold mt-3'>Captivates with every word</h2>
          <p className='text-center p-10 text-base/8 indent-8 text-justify'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nesciunt fuga nostrum illum distinctio
            eum quidem recusandae soluta aliquam laboriosam odit quas, nam molestias fugiat culpa rem
            nulla iste? Modi, molestias. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sunt earum
            possimus accusantium necessitatibus id neque soluta quibusdam explicabo laborum? Deserunt
            vel quia voluptates dicta incidunt illo fuga pariatur sequi error.

            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nesciunt fuga nostrum illum distinctio
            eum quidem recusandae soluta aliquam laboriosam odit quas, nam molestias fugiat culpa rem
            nulla iste? Modi, molestias. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sunt earum
            possimus accusantium necessitatibus id neque soluta quibusdam explicabo laborum? Deserunt
            vel quia voluptates dicta incidunt illo fuga pariatur sequi error.</p>
        </div>
        <div className='p-30'>
          <img className='w-130' src="https://img.freepik.com/premium-photo/handsome-businessman-confident-male-person-formal-suit-achieving-success_1014870-23932.jpg" alt="" />
        </div>
      </div>
      <div className='text-center'>
        <h3 className='font-semibold mt-15'>TESTIMONIALS</h3>
        <h2 className='text-2xl font-semibold mt-3'>See What Others Are Saying</h2>
        <img className='w-40 rounded-full h-40 ml-30 sm:ml-70 md:ml-170 mt-10' src="https://img.freepik.com/premium-photo/positive-young-prosperous-unshaven-male-manager-wears-formal-clothes_95891-699.jpg" alt="" />
        <h3 className='font-semibold mt-10'>Leom John</h3>
        <p className='indent-8 text-justify mx-20 mt-5'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Labore perspiciatis porro eveniet. Optio necessitatibus provident autem, quam qui, dicta molestiae quis quia deleniti aliquam magnam
          temporibus mollitia ex repellendus! Dicta. Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur, deserunt optio eum dolorum iure consectetur quia facilis porro modi placeat
          ea quis explicabo maxime voluptatum unde animi nemo aperiam quos!</p>
      </div>
      <div className='h-50 w-full mt-20 bg-cyan-950 grid grid-cols-3'>
        <div className='text-white m-10'>
          <h3>ABOUT US</h3>
          <p className='mt-5 text-justify'>

            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cupiditate
            dolorem veniam deserunt quisquam eius ad hic maxime dicta ipsum nemo
            itaque necessitatibus quas nobis, illum voluptate, pariatur recusandae alias
            harum!</p>
        </div>
        <div className='text-white pl-10 m-10'>
          <h3 className='font-semibold '>NEWS  LETTER</h3>
          <h5 className=' font-semibold mt-3'>Stay updated with our latest trends</h5>
          <div className="flex items-center gap-2 mt-5">
            <input
              className="text-gray-500 h-8"
              type="email"
              placeholder="EMAIL ID"
            />
            <button className="bg-yellow-500 h-8 rounded-lg flex items-center justify-center">
              <FaArrowRight className="w-10 text-gray-500 hover:text-black" />
            </button>
          </div>
        </div>
        <div className='text-white  m-10'>
          <h2>FOLLOW US</h2>
          <h4 className='mt-5'>Let Us Be Social</h4>
          <div className='flex gap-4 mt-5'>
            <FaInstagram /> <FaFacebook /><FaTwitter /><SiChemex />


          </div>
        </div>
      </div>
         <ToastContainer
        position="top-right"
        autoClose={3000}
        // hideProgressBar={false}
        // newestOnTop={false}
        // closeOnClick={false}
        // rtl={false}
        // pauseOnFocusLoss
        // draggable
        // pauseOnHover
        theme="colored"
        // transition={Bounce}
      />
    </div>
  )
}

export default Home
