import React, { useState, useEffect } from "react";

const Card = (props) => {
	return (
		<div className="card" style={{ width: "18rem" }}>
			<img src={props.image} className="card-img-top" alt={props.name}
				style={{ height: "18rem", objectFit: "contain" }}
			/>
			<div className="card-body">
				<h5 className="card-title">{props.name}</h5>
				<p className="card-text">Raza: {
					props.race
				}</p>
			</div>
		</div>
	)
}

const Home = () => {

	const apiUrlDragonBall = `https://dragonball-api.com/api/characters`;
	const [ characters, setCharacters] = useState([])
	const [page, setPage] = useState(1)
	
	useEffect(() => {
		fetch(apiUrlDragonBall)
			.then(resp => {
				return resp.json()
			})
			.then(data => {
				setCharacters(data.items)
			})
			.catch( err => console.log(err))
	},[])

	const loadMore = async () => {
		// Lógica para cargar más personajes
		setPage(page + 1)
		const resp = await fetch(apiUrlDragonBall + `?page=${page + 1}&limit=10`)
		const data = await resp.json()
		setCharacters( [...characters, ...data.items] )
	}

	return (
		<div className="text-center">
			<h1 className="text-center mt-5">Guerreros Zeta 🙈!</h1>
			<div className="container d-flex flex-wrap justify-content-center gap-3 mt-5">
				{
					characters && characters.length == 0 && <p>
						Cargando
					</p>
				}
				{
					characters && characters.length > 0 && (
						characters.map((item, key) => <Card key={key} {...item} />)
					)
				}
			</div>
			{
				characters && characters.length > 0 && characters.length > 0 && <button onClick={loadMore} className="btn btn-warning my-4">
					Cargar más
				</button>
			}
		</div>
	);
};

export default Home;