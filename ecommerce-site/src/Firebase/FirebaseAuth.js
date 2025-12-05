import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup, signOut } from "firebase/auth";
import { auth } from "./Firebase";
import { query, collection } from "firebase/firestore";
import { fireDB } from "./Firebase";
import { onSnapshot } from "firebase/firestore";


export class Auth {
    provider = new GoogleAuthProvider()

    async doCreateEmailwithPassword(email,password){
        return await createUserWithEmailAndPassword(auth,email,password)
    }

    async doSignInWithEmailAndPassword({email,password}){
        return await signInWithEmailAndPassword(auth,email,password)
    }

    async doGoogleSignIn(){
        const result = await signInWithPopup(auth,this.provider)
        if(result){
            console.log(result)
            return result
        }
    }

    async doSignOut(){
        return auth.signOut()
    }

    async getUser(userArray){
        try{
            const q = query(
                collection(fireDB,'users')
            )
            onSnapshot(q,(QuerySnapshot) => {
                QuerySnapshot.forEach((doc)=>userArray.push({...doc.data(),id:doc.uid}))
            })
            return ()=>data
    }
    catch(error){
        console.log(error)
    }
}
}

const authFirebase = new Auth()
export default authFirebase