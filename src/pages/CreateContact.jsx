import React, {useState} from "react";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { Navigate, useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

export const CreateContact = () => {

    const { store, dispatch } = useGlobalReducer()
    const [name, setName] = useState("")
    const [address, setAddress] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")
    const navigate = useNavigate()

    const addData = () => {
        
        fetch('https://playground.4geeks.com/contact/agendas/mario_ramirez/contacts', {
            method: "POST",
            body: JSON.stringify({
                "name": name,
                "phone": phone,
                "email": email,
                "address": address
            }),
            headers: {
                "Content-Type": "application/json"
            }
        })
            .then(resp => {
                navigate('/')
                console.log(resp.ok); // Será true si la respuesta es exitosa
                console.log(resp.status); // El código de estado 201, 300, 400, etc.
                return resp.json(); // Intentará parsear el resultado a JSON y retornará una promesa donde puedes usar .then para seguir con la lógica
            })
            .then(data => {
                // Aquí es donde debe comenzar tu código después de que finalice la búsqueda
                console.log(data); // Esto imprimirá en la consola el objeto exacto recibido del servidor
            })
            .catch(error => {
                // Manejo de errores
                console.log(error);
            })
    }

    console.log(store)

    return (
        <div className="container mt-5">
            <div className="mb-3">
                <label for="formGroupExampleInput" className="form-label">Full Name</label>
                <input type="text" className="form-control" id="formGroupExampleInput" placeholder="Full Name" onChange={event=>setName(event.target.value)}/>
            </div>
            <div class="mb-3">
                <label for="formGroupExampleInput2" className="form-label">Email</label>
                <input type="text" className="form-control" id="formGroupExampleInput2" placeholder="Enter Email" onChange={event=>setEmail(event.target.value)}/>
            </div>
            <div class="mb-3">
                <label for="formGroupExampleInput3" className="form-label">Phone</label>
                <input type="text" className="form-control" id="formGroupExampleInput3" placeholder="Enter Phone" onChange={event=>setPhone(event.target.value)}/>
            </div>
            <div class="mb-3">
                <label for="formGroupExampleInput4" className="form-label">Address</label>
                <input type="text" className="form-control" id="formGroupExampleInput4" placeholder="Enter Address" onChange={event=>setAddress(event.target.value)}/>
            </div>
            <button type="button" className="btn btn-primary m-3" onClick={()=>addData()}>Save</button>
            <Link to="https://turbo-bassoon-97v4xv6w9g9x2vqw-3000.app.github.dev/">
                   <button type="button" className="btn btn-warning m-3">Get Back to Contacts</button>
            </Link>
        </div>
    )
}