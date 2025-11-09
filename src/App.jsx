
import { Suspense } from 'react';
import './App.css'
import Countries from './Component/Countries.jsx/Countries';

const fetchingdata = async()=>{
  const response =await fetch("https://restcountries.com/v3.1/all?fields=cca3,name,population,flags,independent");
  const data = await response.json();
  return data;
}

function App() {
  const fetchData = fetchingdata()

  return (
    <>
      <h1>Rest Countries Project</h1>
      <Suspense fallback={<h3> Data is loading....</h3>}>
        <Countries fetchData={fetchData}/>
      </Suspense>
    </>
  )
}

export default App
