'use client'
import axios from 'axios';
import React, { useState } from 'react'
import toast from 'react-hot-toast';

const fileUpload = () => {

    const [preveiw, setPreveiw] = useState('');
    const [imageUrl, setImageUrl] = useState('');

    const upload = (e) => {
        const file = e.target.files[0];
        const fd = new FormData();
        fd.append('file', file)
        fd.append('upload_preset', 'MERN_6:30')
        fd.append('cloud_name', 'dyhnpblpk')
        
        axios.post('https://api.cloudinary.com/v1_1/dyhnpblpk/image/upload',fd)
        .then((result) => {
            toast.success('Image Uploaded successfully');
            console.log(result.data);
            setPreveiw(result.data.url);
            setImageUrl(result.data.url)
            
        }).catch((err) => {
            toast.error('Error while uploading image');
            console.log(err);
            
        });
    }

    return (
        <div className='flex flex-col items-center py-20 gap-5'>
            <h1 className='text-5xl'>file Upload</h1>

            <label htmlFor="fileUpload" className='text-2xl mt-20 '>Upload Image file Here</label>
            <input type="file" id='fileUpload' onChange={upload} className=' p-6 bg-amber-300' />

            {
                preveiw && (
                    <div>
                        <img src={preveiw} alt="rounded-full " />
                        <p>image URL : {imageUrl}</p>
                    </div>
                )
            }
        </div>
    )
}

export default fileUpload;