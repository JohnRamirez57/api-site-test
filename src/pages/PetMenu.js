import axios from "axios"
import { useEffect, useState } from "react"
export const PetMenu = () => {
  const [randomState] = useState(Math.random() > 0.5);
  const [petImage, setPetImage] = useState(undefined);
  useEffect(() => {
  const catImageAPI = "https://api.thecatapi.com/v1/images/search"
  const dogImageAPI = "https://dog.ceo/api/breeds/image/random"
  if (randomState) {
    axios.get(catImageAPI)
      .then((res) => res.data)
      .then((data) => data[0].url)
      .then((url) => {
        setPetImage(url)
      });
  } else {
    axios.get(dogImageAPI)
      .then((res) => res.data)
      .then((data) => data.message)
      .then((url) => {
        setPetImage(url)
      });
  }
  }, [randomState]);
  return (
  
    <div>
      <h1>This is the menu!</h1>
      <div>
        <h2>Here's a random pet photo!</h2>
        <img src={petImage} alt="Pet"></img>
      </div>
    </div>
  
)
}