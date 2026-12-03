
import './App.css'
import type { productType } from './type';
const productPromise=async ():Promise<productType[]>=>{
  const res=await fetch("https://fakestoreapi.com/products")
  const data=await res.json()
  return data;
}


function App() {
  

  return (
    <>
    </>

  )
}

export default App
