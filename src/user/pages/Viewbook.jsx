import React, { useEffect, useState } from 'react'
import { FaEye } from "react-icons/fa";
import { FaBackward } from "react-icons/fa";
import { MdOutlineAttachMoney } from "react-icons/md";
import { IoCamera } from "react-icons/io5";
import { useParams } from 'react-router-dom';
import { makePaymentAPI, viewBookAPI } from '../../services/allAPI';
import { server_url } from '../../services/server_url';
import {loadStripe} from '@stripe/stripe-js';

function Viewbook() {
  const [showPhotos, setShowPhotos] = useState(false);
  const [book,setBook]=useState({})
  const {id}=useParams()

  useEffect(()=>{
    viewBooks()
  },[])

  const viewBooks=async()=>{
        const token=sessionStorage.getItem("token")
        if(token){
          const reqHeader={
             "Authorization":`Bearer ${token}`
          }
          const result=await viewBookAPI(id,reqHeader)
          if(result.status==200){
            setBook(result.data)
          }
          else{
            console.log(result);
            
          }
        }else{
          console.log("error");
          
        }
      }
      console.log(book);


      const makePayment=async()=>{
        const stripe = await loadStripe('pk_test_51TPFiwLIGepEb0dZGSpiQP1ovlCoa1ir3xhIwc2LKJRCQp0FpKzFFjakhseA0lWcAsIBHuzziJxloQuMzSSdbE1N00tjvABAix');
        // console.log(stripe);
          const token=sessionStorage.getItem("token")
         if(token){
          const reqHeader={
             "Authorization":`Bearer ${token}`
          }
          const result=await makePaymentAPI(id,reqHeader)
          console.log(result.data);
          const {checkOutURL}=result.data
          window.location.href=checkOutURL
          
        }else{
           console.log("error");
        }
      }
      
  return (
    <div>
       {showPhotos ? (
      <div className='min-h-150 min-w-80 sm:w-100 md:w-200 rounded-lg inset-shadow-xs shadow-lg ml-100 mt-10'>
          <div className='flex justify-between p-4 bg-black text-white rounded'>
            <h3>Book Photos</h3>
            <button onClick={() => setShowPhotos(false)}>X</button>
          </div>
          <h4 className='text-blue-700 flex items-center gap-2 p-8'><IoCamera />Camera click of the book in the hand of seller</h4>
         <div className='flex gap-5 p-5'>
          {/* className='w-70 h-90' */}
{book?.uploadImg?.length>0?book.uploadImg.map((filename,index)=>(<img key={index} width={'200px'} height={'200px'}  className='mx-2 md:mb:-0 mb-2' src={`${server_url}/uploads/${filename}`} alt="book image" />
)): <p>Nothing to display</p>           
 }
 {/* <img className='w-60 h-90' src="https://i.etsystatic.com/25208054/r/il/e1a168/5857300545/il_fullxfull.5857300545_6mbs.jpg" alt="" /> */}
        
         </div>
         </div>):(
      <div className='inset-shadow-2xs rounded shadow-lg min-h-150 min-w-100 sm:w-200  md:w-340 bg-white m-20'>
        <button className='px-90 sm:px-190  md:px-330 p-4' onClick={() => setShowPhotos(true)}><FaEye /></button>
        <div className='grid grid-cols-3'>
          <div className='col-span-3 md:col-span-1 p-10'>
            <img className='w-full h-full' src={book.imageUrl} alt="" />
          </div>

          <div className='col-span-3 md:col-span-2'>
            <h2 className='text-xl font-bold text-center'>{book.title}</h2>
            <h3 className='text-blue-600 mt-3 text-center'>- {book.author} </h3>
            <div className='flex justify-evenly mt-5 p-5'>
              <h4>Publisher : {book.publisher}</h4>
              <h4>Language : {book.language}</h4>
              <h4>No. of pages : {book.pages}</h4>
            </div>
            <div className='flex justify-evenly mt-5 p-5'>
              <h4>Seller Mail : {book.sellerMail}</h4>
              <h4>Real Price : {book.price}</h4>
              <h4>ISBN : {book.isbn}</h4>
               <h4>Category : {book.category}</h4>
            </div>
            <p className='mt-4 text-center p-5 text-base/7 indent-8 text-justify'>{book.abstract}</p>
            <div className='flex gap-2 justify-end p-5'>
              <button className='font-semibold bg-blue-800 rounded p-2 items-center text-white gap-2 flex '><FaBackward /> Back</button>
              <button onClick={makePayment} className='font-semibold bg-green-800 rounded p-2 items-center text-white gap-2 flex '>Buy <MdOutlineAttachMoney /></button>

            </div>
          </div>

        </div>
      </div>)}
     
    </div>
  )
}

export default Viewbook
