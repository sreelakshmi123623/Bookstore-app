import React, { useContext, useEffect, useState } from 'react'
import Header from '../components/Header';
import { Link } from 'react-router-dom';
import { getAllBooksApi } from '../../services/allAPI';
import { searchContext } from '../../ContexAPI/ShareContex';
import { FaBarsProgress } from 'react-icons/fa6';

function Allbook() {
  const{searchKey,setSearchKey}=useContext(searchContext)
  
  const[categories,setCategory]=useState([])
  const[tempBooks,setTempBooks]=useState([])
  // const[listBook,setListBook]=useState(true)
  // const[usersDetail,setUsersDetail]=useState(false)

  const[token,setToken]=useState("")
  const[allBooks,setAllBooks]=useState([])

  useEffect(()=>{
    if(sessionStorage.getItem("token")){
      const userToken=sessionStorage.getItem("token")
      setToken(userToken)
      getallBooks(userToken)
    }
  },[searchKey])

  const getallBooks=async(token)=>{
    const reqHeader={
       "Authorization":`Bearer ${token}`
    }
    const result=await getAllBooksApi(reqHeader,searchKey)
    if(result.status==200){
      setAllBooks(result.data)
      setTempBooks(result.data)
      // add categories
      const tempcategory =result.data.map(item=>item.category)
      setCategory([...new Set(tempcategory)])
    }else{
      console.log(result);
      
    }
  }
  // console.log(categories);
  
// console.log(allBooks);

const filterBook=(category)=>{
  if(category!="no filter"){
    setAllBooks(tempBooks.filter(item=>item.category==category))
  }else{
    setAllBooks(tempBooks)
  }
}


  return (
     <>
     <Header/>

   {token?
   
    
      
   <div className='flex justify-evenly'>
        {/* <div className='bg-blue-200 min-h-200 min-w-70'>
          <input type="radio" />
        </div> */}
        <div className=" w-64 bg-blue-100 p-6 min-h-screen">
        <div className="ml-3 mr-4 col-span-1 mt-20">
              <div className="flex justify-between">
                <h1 className="text-2xl font-semibold mb-5">Filter</h1>
                <button  className="text-2xl md:hidden"><FaBarsProgress/></button>
              </div>
              <div className='md:block hidden'>        
                    {categories?.map((item,index)=>( 
                      <div key={index}  className="mt-3 text-sm w-50 ">
                        <input  onClick={()=>filterBook(item)} name="filter" type="radio" id={item}/>
                        <label className="ms-3" htmlFor={item} >
                         {item}
                        </label>
                      </div>
                    ))   }           
                <div className="mt-3 w-30">
                  <input type="radio" id="noFilter" name="filter" onClick={()=>filterBook("no filter")} />
                  <label className="ms-3">
                    No-Filter
                  </label>
                </div>
              </div>
            </div>
        </div>
        <div>
      <h2 className='text-2xl font-bold text-center mt-5'>ALL BOOKS</h2>

       <div className="relative flex justify-center mb-10" >
             <input value={searchKey} onChange={e=>setSearchKey(e.target.value)} style={{ marginTop: "30px" }}
               type="text"
               placeholder="Search Books"
               className="p-1 pl-10 rounded-full border text-md text-gray-900 w-80"
             />
   <button className='bg-blue-900 mt-6 ml-2 text-white  rounded-md p-1'> Search</button>     
      </div>

      {/* <div className='place-self-center'> */}
        {/* <button onClick={()=>{setListBook(true);setUsersDetail(false)}} className={listBook ?'text-blue-500 p-4 border-gray-200 border-t border-l border-r cursor-pointer':'p-4 border-b border-gray-200 cursor-pointer'}>Book List</button> */}
        {/* listBook */}
        {/* <button onClick={()=>{setUsersDetail(true);setListBook(false)}} className={usersDetail ?'text-blue-500 p-4 border-gray-200 border-t border-l border-r cursor-pointer':'p-4 border-b border-gray-200 cursor-pointer'}>Users</button> */}
        {/* usersDetail */}
      {/* </div> */}
       <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-15' >
          {allBooks.length>0?allBooks.map(book=>(
            <div className='shadow-lg rounded-md min-h-100 w-70 p-2 m-3' hidden={book.status=='pending' || book.status=='sold'}>
            <img className='p-5 w-full h-60' src={book?.imageUrl} alt="" />
            <h4 className='text-center mt-3  text-blue-500'>{book?.author}</h4>
            <h4 className='text-center mb-10'>{book?.title}</h4>
           <Link to={`/view/${book?._id}`} className='ml-30 mb-10 bg-blue-800 p-2 rounded hover:text-black hover:border hover:bg-white text-white'>View</Link>
          </div>)):<p className='font-bold'>Loading...</p>}
          
          {/* <div className='shadow-lg h-100 w-70 p-2 m-3'>
            <img src="https://tse1.mm.bing.net/th/id/OIP.oW2mKTP2yohaMtjw2O01RwHaHa?w=626&h=626&rs=1&pid=ImgDetMain&o=7&rm=3" alt="" />
            <h4 className='text-center  mt-3  text-blue-500'>demoo..</h4>
            <h4 className='text-center'>demoo..</h4>
            <h4 className='text-center'>$10</h4>
          </div>
          <div className='shadow-lg h-100 w-70 p-2 m-3'>
            <img src="https://tse3.mm.bing.net/th/id/OIP.9Em0DqznHZLrTtln5nL8vgHaHa?w=626&h=626&rs=1&pid=ImgDetMain&o=7&rm=3" alt="" />
            <h4 className='text-center  mt-3  text-blue-500'>demoo..</h4>
            <h4 className='text-center'>demoo..</h4>
            <h4 className='text-center'>$8</h4>
          </div>
          <div className='shadow-lg h-100 w-70 p-2 m-3'>
            <img src="https://tse1.mm.bing.net/th/id/OIP.juKN3AZ3nkFr-Z_EKQ6-iAHaHa?w=1000&h=1000&rs=1&pid=ImgDetMain&o=7&rm=3" alt="" />
            <h4 className='text-center mt-3 text-blue-500'>demoo..</h4>
            <h4 className='text-center'>demoo..</h4>
            <h4 className='text-center'>$50</h4>
          </div> */}

     </div>
      </div>

    </div>
    :<div className='w-full h-screen flex justify-center items-center flex-col'>
      <img className='h-50 rounded-lg' src="https://thumbs.dreamstime.com/b/cybersecurity-padlock-digital-lock-technology-network-data-protection-background-ai-generated-267756000.jpg" alt="lock screen" />
        <p className='text-lg font-bold my-15'> please <Link to={'/login'} className='text-blue-600 underline'>Login</Link> to Explore More....</p>
    </div>}

    
   </>
  )

}
export default Allbook
