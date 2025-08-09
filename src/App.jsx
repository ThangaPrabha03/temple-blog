import { BrowserRouter, Routes, Route } from "react-router-dom"
import './App.css'
import './index.css'
import BlogList from "./Pages/BlogList"
import BlogPost from "./Pages/BlogPost"
import BlogCard from "./Components/BlogCard"

function App() {
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<BlogList />} />
      <Route path="/post/:id" element={<BlogPost />} />
      
    </Routes>   
    </BrowserRouter>
  );
}
export default App;