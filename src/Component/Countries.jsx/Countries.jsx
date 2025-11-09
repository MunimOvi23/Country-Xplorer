import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css'
import VisitedCountry from './VisitedCountry/VisitedCountry';


const Countries = ({fetchData}) => {
    const [count, setCount] = useState(0);
    const [visitedCountries, setVisitedCountries] = useState([]);

    const datas = use(fetchData);
    // console.log(datas);
    return (
        <div>
            <h2>Total Count : {datas.length}</h2>
            <h2>Total Visited: {count}</h2>
            <h2>Visited : 
                <div className="VisitedCountry">{visitedCountries.map(visited => <VisitedCountry visited={visited} ></VisitedCountry>)}</div>
            </h2>
            <div className='Countries'>
                {datas.map(data => <Country key={data.cca3} data={data} count={count} setCount={setCount} setVisitedCountries={setVisitedCountries}></Country>)}
            </div>
            
        </div>
    );
};

export default Countries;