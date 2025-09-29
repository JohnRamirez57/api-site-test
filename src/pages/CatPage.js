import axios from "axios"
import { useQuery } from "@tanstack/react-query"
export const CatPage = () =>{
  const catImageAPI = "https://api.thecatapi.com/v1/images/search";
  const catFactAPI = "https://catfact.ninja/fact";
  const {data: catFact, isLoading: catFactLoading, isError: catFactError, refetch: refetchCatFact} = useQuery({
    queryKey: ["catFact"],
    queryFn: () => {
      return axios.get(catFactAPI).then((res) => res.data)
    }
  })

  const {data: catImage, isLoading: catImageLoading, isError: catImageError, refetch: refetchCatImage} = useQuery({
    queryKey: ["catImage"],
    queryFn: () =>{
      const imageLink = axios.get(catImageAPI).then((res) => res.data).then((data) => data[0].url);
      console.log(imageLink);
      return imageLink
    }
  })

  return (<div>
    <div className="pet-buttons">
      <button onClick={refetchCatFact}>New Fact</button>
      <button onClick={refetchCatImage}>New Cat</button>
    </div>
    <div className="pet-info">
      {catImageLoading ? <p>Cat image loading...</p> : catImage ? <img alt="Cat" className="pet-image" src={catImage}></img> : catImageError? <p>Couldn't load cat image.</p> : <p>No Image</p>}
      {catFactLoading ? <p>Cat fact loading...</p>: catFact ? <h1>Fact: {catFact.fact}</h1> : catFactError ? <p>Couldn't load cat fact</p> : <p>Missing Fact</p>}
    </div>
  </div>)
}