import{ useEffect, useState }from "react";
import { createContext } from "react-router-dom";
import { getPublicBooks } from "../services/BookService";


const BooksContext= createContext()

export function BooksProvider({children}){
    const[books,setBooks]= useState([])
    const[refresh,setRefresh]=useState(false)

    const fetchBooks = async()=>{
        try{
            const response = await getPublicBooks()
            setBooks(response.data);

        } catch(error){
            console.error("Failed to fetch books",error)
        }

    }
    useEffect(()=>{
        fetchBooks()
    },[refresh])

    const reloadBooks =()=>setRefresh(prev=>!prev)

  return(
    <BooksContext.Provider value={{books,fetchBooks,reloadBooks}}>
        {children}
    </BooksContext.Provider>
  )
}

export const useBooks =()=> useContext(BooksContext)