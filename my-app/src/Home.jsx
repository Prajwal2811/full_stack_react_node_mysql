import React from 'react';
import {useEffect} from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Home(){
    const [data, setdata] = React.useState([]);
    useEffect(() => {
        axios.get('http://localhost:3000/')
        .then(res => setdata(res.data))
        .catch(error => console.error(error));
    }, []);

    const handleDelete = (id) => {
        axios.delete('http://localhost:3000/delete/' + id)
        .then(res => {
            console.log(res.data);
            window.location.href = '/';
        })
        .catch(error => console.error(error));
    }
    

    return(
        <div className='container mt-5'>
            <h3>Students List</h3>
            <div className='d-flex justify-content-between align-items-center'>
                <Link to="/create" className='btn btn-primary'>Add Student +</Link>
            </div>
            <div className='' style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <table className='table table-hover mt-5'>
                    <thead>
                        <tr>
                            <td>Sr. NO</td>
                            <td>ID</td>
                            <td>Name</td>
                            <td>Email</td>
                            <td>Address</td>
                            <td>Action</td>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((item, index) => (
                            <tr key={index}>
                                <td>{index + 1}</td>
                                <td>{item.id}</td>
                                <td>{item.name}</td>
                                <td>{item.email}</td>
                                <td>{item.address}</td>
                                <td>
                                    <Link to={`/read/${item.id}`} className='btn btn-primary mx-2'>View</Link>
                                    <Link to={`/edit/${item.id}`} className='btn btn-secondary mx-2'>Edit</Link>
                                    <button onClick={() => handleDelete(item.id)} className='btn btn-danger mx-2'>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
        </div>
        </div>
    );
}


export default Home;