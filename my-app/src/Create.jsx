import React from "react";
import {useEffect} from 'react';
import useState from 'react';
import axios from 'axios';
import {useNavigate} from 'react-router-dom';



function Create(){
    const [values, setValues] = React.useState({
        name: "",
        email: "",
        address: ""
    });

    const navigate = useNavigate();

    const handelSubmit = (e) => {
        e.preventDefault();
        axios.post('http://localhost:3000/create', values)
        .then(res => {
            console.log(res.data);
            navigate('/');
        })
        .catch(error => console.error(error));
    };


    const handleClear = () => {
        setValues({
            name: "",
            email: "",
            address: ""
        });
    }

    return(
        <div className='d-flex justify-content-center align-items-center'>
            <div className='w-50 bg-white rounded p-3'>
            <form onSubmit={handelSubmit}>
                <h2>Add Student</h2>
                <div className='mb-2'>
                    <label htmlFor="">Name</label>
                    <input type="text" placeholder='Enter Name' className='form-control' onChange={e => setValues({...values, name: e.target.value})} />
                </div>
                <div className='mb-2'>
                    <label htmlFor="">Email</label>
                    <input type="email" placeholder='Enter Email' className='form-control' onChange={e => setValues({...values, email: e.target.value})} />
                </div>
                <div className='mb-2'>
                    <label htmlFor="">Address</label>
                    <textarea type="text" placeholder='Enter Address' className='form-control' onChange={e => setValues({...values, address: e.target.value})} />
                </div>
                <button className='btn btn-success mx-2'>Submit</button>
            </form>
                <button className='btn btn-light' onClick={handleClear}>Clear</button>
            </div>
        </div>

    )
}


export default Create;