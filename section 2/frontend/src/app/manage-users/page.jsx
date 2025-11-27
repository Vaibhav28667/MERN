'use client'
import { IconPencil, IconPencilCheck, IconTrash } from '@tabler/icons-react';
import axios from 'axios';
import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';

const manageUsers = () => {

  const [loading, setloading] = useState(false);
  const [userList, setuserList] = useState([]);

  const fetchUsers = async() => {
      setloading(true);
      const res = await axios.get('http://localhost:5000/user/getall')
      console.log(res.data);
      setuserList(res.data);
      setloading(false);
   
      
  }

  // console.log(userList);
  
  const deleteUser = async(userId) => {
    const res =await axios.delete(`http://localhost:5000/user/delete/${userId}`)
    if(res.status === 200){
      fetchUsers();
      toast.success('User Deleted Successfully')
    }else{
      toast.error('Error in Deleting User')
    }
  }

    useEffect(() => {
      fetchUsers();
    },[]);

  return (
    <div className='bg-cyan-200 min-h-screen py-20 '>
        <h1 className='text-center font-bold text-5xl mb-10 '>Manage Users</h1>

          <div className='container mx-auto bg-neutral-600 p-2'>
              {
                loading ? (
                  <p>loading....Please Wait....!!</p>
                ):(
                  <table className='w-full border-2 shadow-2xl text-white'>
                    <thead className='bg-gray-400 text-white text-xl '>
                      <tr className='text-left border-b-2 border-amber-50'>
                        <th className='p-2'>Name</th>
                        <th className='p-2'>Email</th>
                        <th className='p-2'>Registered At</th>
                        <th className='p-2'>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {
                        userList.map((user) => {
                          return(
                            <tr key={user._id} className='border-b-2 hover:bg-blue-400 '>
                              <td className='p-2'>{user.name}</td>
                              <td className='p-2'>{user.email}</td>
                              <td className='p-2'>{user.createdAt}</td>
                              <td className='p-2'>
                                  <button className='bg-green-600 text-white px-4 py-2 rounded-lg border-2 hover:bg-green-700'>
                                    <Link href={`/update-user/${user._id}`}>
                                      <IconPencilCheck/>
                                    </Link>
                                  </button>
                                  <button onClick={ () => { deleteUser(user._id) } }
                                  className='bg-red-600 text-white hover:bg-red-700 px-4 py-2 rounded-lg border ml-4'><IconTrash size={20}/></button>

                              </td>
                            </tr>
                          )
                        })
                      }
                    </tbody>
                  </table>
                )
              }
          </div>

    </div>
  )
}



export default manageUsers