import axios from "axios"
import { useQuery } from "@tanstack/react-query"
export const DogPage = () =>{
  const dogImageAPI = "https://dog.ceo/api/breeds/image/random";
  const dogFactAPI = "https://dogapi.dog/api/v2/facts";
  const {data: dogFact, isLoading: dogFactLoading, isError: dogFactError, refetch: refetchdogFact} = useQuery({
    queryKey: ["dogFact"],
    queryFn: () => {
      return axios.get(dogFactAPI).then((res) => res.data.data[0].attributes.body)
    }
  })

  const {data: dogImage, isLoading: dogImageLoading, isError: dogImageError, refetch: refetchdogImage} = useQuery({
    queryKey: ["dogImage"],
    queryFn: () =>{
      return axios.get(dogImageAPI).then((res) => res.data).then((data) => data.message);
    }
  })

  return (<div>
    <div className="pet-buttons">
      <button onClick={refetchdogFact}>New Fact</button>
      <button onClick={refetchdogImage}>New Dog</button>
    </div>
    <div className="pet-info">
      {dogImageLoading ? <p>Dog image loading...</p> : dogImage ? <img alt="dog" className="pet-image" src={dogImage}></img> : dogImageError? <p>Couldn't load dog image.</p> : <p>No Image</p>}
      {dogFactLoading ? <p>Dog fact loading...</p>: dogFact ? <h1>Fact: {dogFact}</h1> : dogFactError ? <p>Couldn't load dog fact</p> : <p>Missing Fact</p>}
    </div>
  </div>)
}