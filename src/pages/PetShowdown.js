import axios from "axios"
import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
export const PetShowdown = () =>{
  const catImageAPI = "https://api.thecatapi.com/v1/images/search"
  const dogImageAPI = "https://dog.ceo/api/breeds/image/random"
  const [catScore, setCatScore] = useState(0);
  const [dogScore, setDogScore] = useState(0);
  const {data: catData, refetch: catRefetch, isLoading: catLoading, isError: catError} = useQuery({
    queryKey: ["catImage"],
    queryFn: () =>{
      return axios.get(catImageAPI).then((res) => res.data).then((data) => data[0].url)
    }
  })
  const {data: dogData, refetch: dogRefetch, isLoading: dogLoading, isError: dogError} = useQuery({
    queryKey: ["dogImage"],
    queryFn: () =>{
      return axios.get(dogImageAPI).then((res) => res.data).then((data) => data.message)
    }
  })
  const updateCatScore = () =>{
    setCatScore(catScore + 1);
  }

  const updateDogScore = () =>{
    setDogScore(dogScore + 1)
  }

  const fetchPetImages = () =>{
    catRefetch();
    dogRefetch();
  }

  return (
  <div className="showdown-container">
    <div className="cat-container">
      <div className="cat-image-container">
        {catLoading ? <p>Cat image loading...</p> : catData ? <img src={catData} alt="Cat"></img> : catError ? <p>Couldn't load cat image...</p> : <p>No image found</p>}
      </div>
      <div className="cat-vote-container">
        <h1>Score: {catScore}</h1>
        <button className="pet-vote" onClick={() => {updateCatScore(); fetchPetImages()}}>Vote</button>
      </div>
    </div>
    <div className="dog-container">
      <div className="dog-image-container">
        {dogLoading ? <p>Dog image loading...</p> : dogData ? <img src={dogData} alt="Dog"></img> : dogError ? <p>Couldn't load dog image...</p> : <p>No image found</p>}
      </div>
      <div className="dog-vote-container">
        <h1>Score: {dogScore}</h1>
        <button className="pet-vote" onClick={() => {updateDogScore(); fetchPetImages()}}>Vote</button>
      </div>
    </div>
  </div>
  )
}