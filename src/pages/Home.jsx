import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { Card } from "../components/card.jsx";
import { useEffect, useState } from "react";
import { UpdateContact } from "./UpdateContact.jsx";
import { Link } from 'react-router-dom';



export const Home = () => {

	const { store, dispatch } = useGlobalReducer()

	const [list, setList] = useState([])

	const getData = () => {

		fetch('https://playground.4geeks.com/contact/agendas/mario_ramirez/contacts')
			.then(response => {
				if (!response.ok) {
					throw Error(response.statusText);
				}
				// Lee la respuesta como JSON
				return response.json();
			})
			.then(responseAsJson => {
				// Haz lo que quieras con la respuesta JSONificada
				setList(responseAsJson.contacts);
				dispatch({
					type: "add_contact",
					payload: responseAsJson.contacts
				})
			})
			.catch(error => {
				console.log('Looks like there was a problem: \n', error);
			});
	}

	useEffect(() => {
		getData()
	}, [])


	const deleteContact = (id) => {
		fetch(`https://playground.4geeks.com/contact/agendas/mario_ramirez/contacts/${id}`, {
			method: 'DELETE',
		})
			.then(res => {
				res.json()
				getData()
			})
			.then(response => { })
			.catch(error => console.error(error));
	}

	console.log(store)

	return (
		<div>
			<div className="text-center mt-5 mb-5 text-primary">
				<h1><strong>Welcome to Your Contact List!</strong></h1>
			</div>
			{list.map((datosMapeoLista, indice) => {
				return (
					<>
						<div className="row border border-primary m-3 p-2">
							<div className="col-2 d-flex justify-content-center align-items-center">
								<img className="w-75 rounded-circle" src="https://plus.unsplash.com/premium_photo-1739786996060-2769f1ded135?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
							</div>
							<div className="col-8">
								<h1>{datosMapeoLista.name}</h1>
								<div className="d-flex flex-row">
									<i class="fa-solid fa-location-arrow me-3"></i>
									<p>{datosMapeoLista.address}</p>
								</div>
								<div className="d-flex flex-row">
									<i class="fa-solid fa-phone me-3"></i>
									<p>{datosMapeoLista.phone}</p>
								</div>
								<div className="d-flex flex-row">
									<i class="fa-solid fa-envelope me-3"></i>
									<p>{datosMapeoLista.email}</p>
								</div>
							</div>
							<div className="col-2">
								<Link to={`https://turbo-bassoon-97v4xv6w9g9x2vqw-3000.app.github.dev/UpdateContact/${datosMapeoLista.id}`}>
									<i class="fa-solid fa-pen-to-square m-3"></i>
								</Link>
								
								<i class="fa-solid fa-trash m-3" onClick={() => deleteContact(datosMapeoLista.id)}></i>
							</div>

						</div>
					</>
				)
			})}
		</div>
	);
}; 