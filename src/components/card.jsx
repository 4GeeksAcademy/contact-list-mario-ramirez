
export const Card = ({ datos }) => {

    console.log(datos)

    const deleteContact = (id) => {
        fetch(`https://playground.4geeks.com/contact/agendas/mario_ramirez/contacts/${id}`, {
            method: 'DELETE',
        })
            .then(res => res.json())
            .then(response => { /* manejar la respuesta */ })
            .catch(error => console.error(error));
    }


    return (
        <div className="row border border-primary m-3 p-2">
            <div className="col-2 d-flex justify-content-center align-items-center">
                <img className="w-75 rounded-circle" src="https://plus.unsplash.com/premium_photo-1739786996060-2769f1ded135?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
            </div>
            <div className="col-8">
                <h1>{datos.name}</h1>
                <div className="d-flex flex-row">
                    <i class="fa-solid fa-location-arrow me-3"></i>
                    <p>{datos.address}</p>
                </div>
                <div className="d-flex flex-row">
                    <i class="fa-solid fa-phone me-3"></i>
                    <p>{datos.phone}</p>
                </div>
                <div className="d-flex flex-row">
                    <i class="fa-solid fa-envelope me-3"></i>
                    <p>{datos.email}</p>
                </div>
            </div>
            <div className="col-2">
                <i class="fa-solid fa-pen-to-square m-3"></i>
                <i class="fa-solid fa-trash m-3" onClick={() => deleteContact(datos.id)}></i>
            </div>

        </div>
    )
}