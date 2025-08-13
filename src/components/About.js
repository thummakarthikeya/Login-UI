import React, { useEffect, useState } from 'react'
import axios from 'axios'
const About = () => {


    const [data, setData] = useState([]);


    useEffect(()=>{
        axios.get('http://localhost:4000/data')
        .then(data =>{
            console.log("fetching data",data.data)
            setData(data.data);
        })
        .catch(err => {
            console.log("error is ", err);
        })
    },[])

  return (
    <div>
        <h1>Hellloooooo</h1>
        {
          <input type='text'></input>
           
        }
    </div>
  )
}

export default About
