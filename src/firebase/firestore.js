// FIRESTORE IS USED TO HANDLE DATABASE OPERATIONS
import { app } from "./config";
import { getFirestore, collection } from "firebase/firestore";


// init db
export const db = getFirestore(app);

// get colleciton
// if you want you can get here or you can get in some other file where CRUD operation done
export const postscollection = collection(db, "posts");


