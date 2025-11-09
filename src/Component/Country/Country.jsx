import React, {  useState } from 'react';
import './Country.css'

const Country = ({data, count, setCount, setVisitedCountries}) => {
    const [visited, setVisited] = useState(false)

    let valueInd;
    {if(data.independent === true){
         valueInd = "Independent"
    }else{
         valueInd ="Not Independent"
    }}

    const clickingName = ()=>{
        // console.log("btn clicked")
        const changeState = !visited
        setVisited(prev => !prev)
        
        console.log(changeState);
        if(changeState){
            // console.log("Visited")
            increament()
            
            
        }else{
            // console.log("Not visited")
            decreament()
        }
    }

    const increament = ()=>{
        const newCount = count + 1;
        setCount(newCount);
    }

    const decreament = () =>{
        const newCount = count - 1;
        setCount(newCount);
    }

    const toggleCountry = (countryname)=>{
        setVisitedCountries(prev =>
            prev.includes(countryname) ? prev.filter(c=> c !== countryname)
            : [...prev, countryname]
        )
    }

    return (
        <div className='Country'>
            <h3>{data.name.common}</h3>
            <h3>Population : {data.population}</h3>
            <h3>Independent : {valueInd}</h3>
            <img className='imgHight' src={data.flags.png} alt={data.flags.alt} />
            <button onClick={() => {toggleCountry(data.flags.png); clickingName()}} className={`CountryButton ${visited ? "CountryVisited" : ""}`}>{visited===true ? "Visited" :"Not Visited"}</button>
        </div>
    );
};

export default Country;