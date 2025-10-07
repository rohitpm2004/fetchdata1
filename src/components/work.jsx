import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const Work = () => {
     
    let [data,setdata] = useState([])
    let [loading,setloading] = useState(true)
    let [error,seterrors] = useState(null) 

    useEffect(()=>{
        fetch("https://api.github.com/users")
        .then(response =>{
            if(!response.ok){
                throw new Error("Network response was not ok")
            }
            return response.json()
        })
        .then(data =>{
            setdata(data);
            setloading(false);
        })
        .catch(errors =>{
            seterrors(errors)
            setloading(false);
        })
    },[])
     
    useEffect(()=>{
        console.log(data);
        
    },[data])


    if(loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error.message}</p>;



  return (
    <>
    <div className="container">
        {data.map((item,index)=>(
            <div className="user">
                <img src={item.avatar_url} alt={item.login} />
                <h2>{item.login}</h2>
                <a href={item.repos_url}>view details</a>
            </div>
        ))}
    </div>
      
    </>
  )
}

export default Work
