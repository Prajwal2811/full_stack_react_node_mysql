import React, { useEffect } from 'react'
import {useParams} from 'react-router-dom'
import axios from 'axios'
import {useState} from 'react'
import { Link } from 'react-router-dom'


function Edit() {
    const {id} = useParams();
    useEffect(() => {
        axios.get(`http://localhost:3000/read/${id}`)
          .then(res => {
            const data = res.data[0];
            setValues({
              name: data.name,
              email: data.email,
              address: data.address
            });
          })
          .catch(error => console.error(error));
      }, [id]);

    const [values, setValues] = React.useState({
           name : '',
           email : '',   
           address : ''
       });


       const handleUpdate = (e) => {
        e.preventDefault();
        axios.put(`http://localhost:3000/update/${id}`, values)
        .then(res => {
            console.log(res.data);
            window.location.href = '/';
        });
    }
    
  return (
    <div className='d-flex justify-content-center align-items-center'>
        <div className='w-50 bg-white rounded p-3'>
            <form onSubmit={handleUpdate}>
                <h2>Edit Student</h2>
                <div className='mb-2'>
                    <label htmlFor="">Name</label>
                    <input type="text" value={values.name} placeholder='Enter Name' className='form-control' onChange={e => setValues({...values, name: e.target.value})} />
                </div>
                <div className='mb-2'>
                    <label htmlFor="">Email</label>
                    <input type="email" value={values.email} placeholder='Enter Email' className='form-control' onChange={e => setValues({...values, email: e.target.value})} />
                </div>
                <div className='mb-2'>
                    <label htmlFor="">Address</label>
                    <textarea type="text" value={values.address} placeholder='Enter Address' className='form-control' onChange={e => setValues({...values, address: e.target.value})} />
                </div>
                <button className='btn btn-success mx-2'>Update</button>
            </form>
        </div>
    </div>
  )
}

export default Edit