import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Home = () => {
  const [data, setData] = useState([]);

  useEffect(() => { 
    axios.get('http://localhost:4000/data')
      .then(res => {
        console.log("Fetched data:", res.data); // Debug here!
        setData(res.data);
      })
      .catch(error => {
        console.log("error fetching the data:", error);
      });
  }, []);
  

  return (
    <div>
      <h1>Hi Hello, I am Home Component!</h1>
      {
        data.map((one, index) => (
          <h3 key={index}>{one.name} - {one.age}</h3>
        ))
      }
    </div>
  );
};

export default Home;
