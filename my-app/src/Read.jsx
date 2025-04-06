import React from 'react';
import {useEffect} from 'react';
import {useParams} from 'react-router-dom';
import axios from 'axios';
import {useState} from 'react';
import { Link } from 'react-router-dom';



function Read() {
    const {id} = useParams();
    const [student, setStudentData] = useState([]);
    useEffect(() => {
        axios.get('http://localhost:3000/read/'+ id)
        .then(res => setStudentData(res.data))
        .catch(error => console.error(error))
    } , []);
      
  return (
    <div>
        <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
            <div className="w-75 w-md-50 bg-white rounded-4 shadow p-4">
                <h2 className="text-center mb-4 text-primary">Student Details</h2>
                {student.length > 0 ? (
                student.map((item, index) => (
                    <div
                    key={index}
                    className="border rounded-3 p-3 mb-3 bg-light-subtle shadow-sm"
                    >
                    <p className="mb-1">
                        <strong>Name:</strong> {item.name}
                    </p>
                    <p className="mb-1">
                        <strong>Email:</strong> {item.email}
                    </p>
                    <p className="mb-3">
                        <strong>Address:</strong> {item.address}
                    </p>
                    </div>
                ))
                ) : (
                <p className="text-center text-muted">No student data available.</p>
                )}
                <div className="text-center mt-3">
                <Link to="/" className="btn btn-outline-primary px-4">
                    Back
                </Link>
                </div>
            </div>
            </div>

           
    </div>
  )
}

export default Read