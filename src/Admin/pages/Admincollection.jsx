import React, { useEffect, useState } from 'react'
import Adminheader from '../components/Adminheader'
import Adminsidebar from '../components/Adminsidebar'
import { getAllAdminBookAPI, getAllAdminUsersAPI, getUpdateBookStatusAPI } from '../../services/allAPI'
import { server_url } from '../../services/server_url'
import { ToastContainer, toast } from 'react-toastify';


function Admincollection() {

  const [bookListStatus, setBookListStatus] = useState(true)
  const [userListStatus, setUserListStatus] = useState(false)

  const [allBooks, setAllBooks] = useState([])
  const [allUsers, setAllUsers] = useState([])

  useEffect(() => {
    const token = sessionStorage.getItem("token")
    getAllBooks(token)
    getAllUsers(token)
  }, [])

  const getAllBooks = async (token) => {
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const result = await getAllAdminBookAPI(reqHeader)
    if (result.status == 200) {
      setAllBooks(result.data)
    } else {
      console.log(result);

    }
  }
  console.log(allBooks);

  const getAllUsers = async (token) => {
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const result = await getAllAdminUsersAPI(reqHeader)
    if (result.status == 200) {
      setAllUsers(result.data)
    } else {
      console.log(result);

    }
  }
  console.log(allUsers);


  const getUpdateBooks = async (bookId) => {
    const token = sessionStorage.getItem("token")
    if (token) {
      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }
      const result = await getUpdateBookStatusAPI(bookId,reqHeader)
      if (result.status == 200) {
        toast.success("Book Approved")
        getAllBooks(token)
      } else {
        console.log(result);

      }
    }
  }

  return (
    <>

      <Adminheader />
      <div className='md:grid grid-cols-5 gap-2'>
        <div className='col-span-1'>
          <Adminsidebar />
        </div>
        <div className='col-span-4 p-10'>
          <h1 className='text-3xl text-center font-bold '> All Collections</h1>
          {/* tabs */}
          <div className='flex justify-center items-center my-8 font-medium text-lg'>
            <p onClick={() => { setBookListStatus(true); setUserListStatus(false) }} className=
              {bookListStatus ? ' text-blue-500 p-4 border-gray-200 border-t border-r border-l rounded cursor-pointer' :
                'p-4 border-b border-gray-200 cursor-pointer'}> Books</p>
            <p onClick={() => { setUserListStatus(true); setBookListStatus(false) }} className=
              {userListStatus ? ' text-blue-500 p-4 border-gray-200 border-t border-r border-l rounded cursor-pointer' :
                'p-4 border-b border-gray-200 cursor-pointer'}> Users</p>
          </div>
          {/* content */}
          {bookListStatus &&
            <div className='md:grid grid-cols-4 w-full my-5'>

              {/* duplicate card */}
              {allBooks?.length>0?allBooks.map((book)=>(
                <div key={book?._id} className="shadow rounded p-3 m-4">
                  <img className='w-full h-65' src={book?.imageUrl} alt="book" />
                  <div className="flex flex-col justify-center items-center mt-4">
                    <p className="text-blue-700 font-bold text-lg">{book?.author}</p>
                    <p>{book?.title}</p>
                    <p className='text-blue-600'>${book?.price}</p>
                  {book?.status!="Approved"?<button onClick={()=>getUpdateBooks(book?._id)} className="p-3 rounded border mt-2 mb-5 bg-green-700 w-full text-white hover:border-green-600 hover:bg-white hover:text-green-700">
                      Approve</button>:
                    <div className="flex justify-end w-full">
                      <img width={'40px'} height={'40px'} src="https://static.vecteezy.com/system/resources/previews/017/177/791/original/round-check-mark-symbol-with-transparent-background-free-png.png" alt="tickmark" />
                    </div>}
                  </div>
                </div>)) : <p>Loading....</p>}
            </div>

          }
          {userListStatus &&
            <div className='md:grid grid-cols-3 w-full my-5'>
              {/* duplicate card */}
              {allUsers?.length > 0 ? allUsers.map((user) => (
                <div key={user?._id} className="shadow rounded p-2 m-2 bg-gray-200">
                  <p className='text-red-700 font-bold text-md'>ID : {user?._id}</p>
                  <div className='flex items-center mt-3'>
                    {user?.picture ? <img width={'100px'} height={'100px'} style={{ borderRadius: '50%' }} src={user?.picture.startsWith('https://lh3.googleusercontent.com/') ? user?.picture : `${server_url}/uploads/${user?.picture}`} alt="user" />
                      : <img width={'100px'} height={'100px'} style={{ borderRadius: '50%' }} src="https://img.freepik.com/premium-vector/man-character_665280-46970.jpg" alt="user" />
                    }                  <div className='flex flex-col ml-3 w-full'>
                      <p className='text-blue-800 text-lg font-bold'> {user?.username}</p>
                      <p>{user?.email}</p>
                    </div>
                  </div>
                </div>)) : <p>Loading....</p>}
            </div>
          }
        </div>
      </div>
      <ToastContainer
        position="top-right"
        autoClose={5000}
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
    </>
  )
}

export default Admincollection
