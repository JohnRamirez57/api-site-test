import './API-test-styles.css';
import {BrowserRouter, Routes, Route} from "react-router-dom"
import {QueryClientProvider, QueryClient} from "@tanstack/react-query"
import { PetMenu } from './pages/PetMenu';
import { CatPage } from './pages/CatPage';
import { DogPage } from './pages/DogPage';
import { PetShowdown } from './pages/PetShowdown';
import {NBar} from "./pages/NBar"


function App() {
  const client = new QueryClient({defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      refetchOnMount: false,
    }
  }});
  return (
    <div className="App">
      <QueryClientProvider client={client} >
        <BrowserRouter>
        <NBar/>
          <Routes>
            <Route path="/" element={<PetMenu/>}></Route>
            <Route path="/cat-page" element={<CatPage/>}></Route>
            <Route path="/dog-page" element={<DogPage/>}></Route>
            <Route path="/pet-showdown" element={<PetShowdown/>}></Route>
          </Routes>
        </BrowserRouter>
      </QueryClientProvider>
    </div>
  );
}

export default App;
