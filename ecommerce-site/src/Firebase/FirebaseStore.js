import { addDoc, collection, deleteDoc, getDocs, query, where, orderBy, onSnapshot, setDoc} from "firebase/firestore";
import authFirebase from "./FirebaseAuth";
import { fireDB } from "./Firebase";
import { doc } from "firebase/firestore";



export class Store {
    async addUser(userData){
        try{
            const userRef = collection(fireDB,"users")
            const q = query(userRef,where("email","==",userData.email))
            const querySnapshot = await getDocs(q);
            if (!querySnapshot.empty) {
                console.log("User already exists in the database");
                return;
            }
           
                await addDoc(userRef,userData)
           
        }
        catch(error){
            throw error
        }
    }

    async addProducts(products){
        try{
            const productRef = collection(fireDB,"Products")
            await addDoc(productRef,products)
            console.log('Added')
        }
        catch(error){
            console.log(error)
        }
    }

    async displayProducts(productArray){
        try{
            const q = query(
                            collection(fireDB,'Products'),orderBy('time')
            
                        )
                        const data = onSnapshot(q,(QuerySnapshot) => {
                            QuerySnapshot.forEach((doc)=>productArray.push({...doc.data(),id:doc.id}))

                        })
                        return ()=>data
                    }
                    catch(error){
                        console.log(error)
                    }
    }
    async updateProducts(products){
        try{
            await setDoc(doc(fireDB,'Products',products.id),products)
        }
        catch(error){
            console.log(error)
        }
    }

    async deleteProduct(products){
        try{
            await deleteDoc(doc(fireDB,'Products',products.id))
            console.log(products.id)
        }
        catch(error){
            console.log(error)
        }
    }
}

const store = new Store()
export default store