import React, { useState } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { Link } from 'react-router-dom';
import { useParams } from "react-router-dom";
import { useNavigate } from 'react-router-dom';

export const UpdateContact = () => {

    const { store, dispatch } = useGlobalReducer()
    const [name, setName] = useState("")
    const [address, setAddress] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")
    const {id} = useParams()
    const navigate = useNavigate()

    const updateData = () => {
        
        fetch(`https://playground.4geeks.com/contact/agendas/mario_ramirez/contacts/${id}`, {
            method: 'PUT', // or 'POST'
            body:  JSON.stringify({
                "name": name,
                "phone": phone,
                "email": email,
                "address": address
            }),
            headers: {
                'Content-Type': 'application/json'
            }
        })
            .then(res => {
                if (!res.ok) throw Error(res.statusText);
                navigate('/')
                return res.json();
            })
            .then(response => console.log('Success:', response))
            .catch(error => console.error(error));

    }

    console.log(store)

    return (
        <div className="container mt-5">
            <div className="mb-3">
                <label for="formGroupExampleInput" className="form-label">Full Name</label>
                <input type="text" className="form-control" id="formGroupExampleInput" placeholder="Full Name" onChange={event => setName(event.target.value)} />
            </div>
            <div class="mb-3">
                <label for="formGroupExampleInput2" className="form-label">Email</label>
                <input type="text" className="form-control" id="formGroupExampleInput2" placeholder="Enter Email" onChange={event => setEmail(event.target.value)} />
            </div>
            <div class="mb-3">
                <label for="formGroupExampleInput3" className="form-label">Phone</label>
                <input type="text" className="form-control" id="formGroupExampleInput3" placeholder="Enter Phone" onChange={event => setPhone(event.target.value)} />
            </div>
            <div class="mb-3">
                <label for="formGroupExampleInput4" className="form-label">Address</label>
                <input type="text" className="form-control" id="formGroupExampleInput4" placeholder="Enter Address" onChange={event => setAddress(event.target.value)} />
            </div>
            <button type="button" className="btn btn-primary m-3" onClick={() => updateData()}>Save</button>
            <Link to="https://turbo-bassoon-97v4xv6w9g9x2vqw-3000.app.github.dev/">
                <button type="button" className="btn btn-warning m-3">Get Back to Contacts</button>
            </Link>
        </div>
    )
}