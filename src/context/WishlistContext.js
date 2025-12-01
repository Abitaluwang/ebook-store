import{createContext,useState,useContext} from "react";

const WishlistContext=createContext();

export function WishlistProvider({children}){
    const[wishlist,setWishlist]=useState([])

    const addToWishlist=(book)=>{
        const exists = wishlist.find((item)=> item.id === book.id)

        if(!exists){
            setWishlist([...wishlist, book])
        }
    };

    const removeFromWishlist=(id)=>{
setWishlist(wishlist.filter((item)=>item.id !== id))
    };


const clearWishlist =()=> setWishlist([])

return(
    <WishlistContext.Provider
    value={{wishlist,addToWishlist,removeFromWishlist,clearWishlist}}
>
    {children}
   </WishlistContext.Provider>
)
}

export const useWishlist=()=> useContext(WishlistContext);