import { collection, doc, onSnapshot, orderBy, query, QuerySnapshot, setDoc, Timestamp } from "firebase/firestore";
import { createContext, useContext, useEffect, useState } from "react";
import Loading from "../Components/Loader/Loading";
import { toast } from "react-toastify";
import { fireDB } from "../Firebase/Firebase";
import store from "../Firebase/FirebaseStore";
import authFirebase from "../Firebase/FirebaseAuth";

const StateContext = createContext()

export const UseStateContextProvider = ({children}) =>{
    const [mode,setMode] = useState('light')
    const [loading,setLoading] = useState(false)
    const toggleMode = () =>{
        if (localStorage.getItem('mode') == 'light' || mode == 'light'){
            setMode('dark')
            document.body.style.backgroundColor = '#0F0F0F'
            localStorage.setItem('mode','dark')
            localStorage.removeItem('light')
        }
        else{
            setMode('light')
            document.body.style.backgroundColor = 'white'
            localStorage.setItem('mode','light')
            localStorage.removeItem('dark')
        }
    }

    const [users,setUser] = useState([])
    const [products,setProducts] = useState({
        productTitle: null,
        price:null,
        image_url:null,
        category:null,
        description:null,
        time:Timestamp.now(),
        date:new Date().toLocaleString(
            "en-us",
            {
                month:"short",
                day:"2-digit",
                year:"numeric"
            }
        )
    })

    async function addProducts(){
        setLoading(true)
        try{
            await store.addProducts(products)
            toast.success('Added Successfully')
            getProductData()
            setLoading(false)
        }
        catch(error){
            setLoading(false)
            console.log(error)
        }
    }

    const [productData,setProductData] = useState()

    async function getProductData(){
        setLoading(true)
        try{
            const q = query(
                collection(fireDB,'Products'),orderBy('time')

            )
            const data = onSnapshot(q,(QuerySnapshot) => {
                let productArray = []
                QuerySnapshot.forEach((doc)=>productArray.push({...doc.data(),id:doc.id}))
                setProductData(productArray)
            })
            setLoading(false)
            return ()=>data
        }
        catch(error){
            console.log(error)
        }
    }

    function editHandle(item){
        setProducts(item)
    }

    async function updateProduct(e){
        e.preventDefault()
        setLoading(true)
        try{
            await store.updateProducts(products)
            console.log(productData.id)
            toast.success('Updated Sucessfully')
            getProductData()
            setLoading(false)
            
            
        }
        catch(error){
            console.log(error)
            setLoading(false)
        }
        setProducts("")
    }

    async function deleteProducts(productData){
       
        try{
            setLoading(true)
            await store.deleteProduct(productData)
            toast.success('Product Deleted Sucessfully')
            getProductData()
            setLoading(false)
        }
        catch(error){
            console.log(error)
            setLoading(false)
        }
    } 

    useEffect(()=>{
        getProductData(
        )
        getUser()
    },[])

    async function getUser(){
        let userData = []
        authFirebase.getUser(userData)
        setUser(userData)
    }

   
    return(
        <StateContext.Provider value={{mode, toggleMode,loading,setLoading,productData,products,setProducts,setProductData,addProducts,getProductData,users,editHandle,updateProduct,deleteProducts}} >
           
            {children}
        </StateContext.Provider>
    )

}

export const UseStateContext = () =>{
    return useContext(StateContext)
}