import "./index.css"
import "./App.css"
import {useEffect, useState} from "react";
import {PokemonCard} from "./PokemonCard.jsx";

export const Pokemon = () => {

    const [pokemon ,setPokemon ]= useState([]);
    const [loading,setLoading] = useState(true);
    const[error,setError] =useState(null);
    const[search,setSearch] =useState("");


    const API ="https://pokeapi.co/api/v2/pokemon?limit=124";

    const fetchPokemon = async () => {
        try{
            const res = await fetch(API);
            const data= await res.json();
           // console.log(data);

            const datailedPockemonData = data.results.map(async (curPokemon)=>{
                const res =await fetch(curPokemon.url);
                const data = await res.json();

                return data;

            })

            // console.log(datailedPockemonData);

            const detailedResponses = await Promise.all(datailedPockemonData);
            console.log(detailedResponses);

            setPokemon(detailedResponses);
            setLoading(false);
            setError(error);

        }
        catch(error){
            console.log(error)
            setLoading(false);
            setError(error);

        }
    }
    useEffect(()=>{
        fetchPokemon();

    },[])

    //search functionality
    const searchData = pokemon.filter((curPokemon)=>
        curPokemon.name.toLowerCase().includes(search.toLowerCase()))

    if(loading){
        return <div>
            <h1>Loading...</h1>
        </div>
    }


    if(error){
        return <div>
           <h1>{error.message}</h1>
        </div>;
    }
    return (
        <>
            <section className="container">
                <header>
                    <h1>Let's Catch Pokemon</h1>

                    <div className="pokemon-search">
                        <input type="text" placeholder="Search Pokemon..."  value={search}
                        onChange={(e)=>setSearch(e.target.value)}/>


                    </div>
                </header>
                <div>
                <ul className="cards">
                    {/*{pokemon.map((curPokemon)=>{*/}
                    {/*  //  return <li key={curPokemon.id}>{curPokemon.name}</li>*/}

                    {searchData.map((curPokemon)=>{
                        return <PokemonCard key={curPokemon.id} pokemonData={curPokemon}/>
                        })
                    }
                </ul>
                </div>

            </section>
        </>
    )
}