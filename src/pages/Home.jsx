import React, { useState , useEffect } from 'react'

import Allcards from '../components/Allcards';

function Home() {
  const [data , setdata] = useState([])

async function getData(){
  const res = await fetch('https://fakestoreapi.com/products');
  const finatData = await res.json();
  console.log(finatData);
  setdata(finatData);
}


useEffect( () => {
getData();
},[])

  return (
    <>
  {
   <div className="card-container">
  {data.map((item) => (
    <Allcards key={item.id} item={item} />
  ))}
</div>
  }
    </>
  )
}

export default Home