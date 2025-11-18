'use client'
import axios from 'axios';
import React, { useEffect, useState } from 'react'

const manageUsers = () => {

  const [loading, setloading] = useState(false);
  const [userList, setuserList] = useState([]);

  const fetchUsers = () => {
      setloading(true);
      const res = axios.get('http://localhost:5000/user/getall')
      console.log(res);
   
      
  }

    useEffect(() => {
      fetchUsers();
    },[]);

  return (
    <div className='bg-cyan-400 min-h-screen py-20 '>
        <h1 className='text-center font-bold text-5xl mb-10 '>Manage Users</h1>

          <div className='container mx-auto bg-fuchsia-700'>
              
          </div>

    </div>
  )
}



export default manageUsers