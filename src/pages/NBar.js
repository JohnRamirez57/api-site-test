import { Link } from "react-router-dom"
export const NBar = () =>{
  return (
    <div className="nav-bar">
      <Link to={"/"}><button>Home</button></Link>
      <Link to={"/cat-page"}><button>Cats</button></Link>
      <Link to={"/dog-page"}><button>Dogs</button></Link>
      <Link to={"/pet-showdown"}><button>Showdown</button></Link>
    </div>
    
  )
}