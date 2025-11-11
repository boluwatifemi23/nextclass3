//number(integer, float, double), string,boolean,undefined,null,array,object,void
"use client"
// let age: undefined| number;

// const name: string | undefined = "Felix";
// const isOld: boolean | undefined
import { User, UserProfile } from "../utils/type";

// const getUser = (id: number) => User | undefined = (id:number) => {
//     const user = users.find((eachuser) => eachuser.id === id);
//     return user;
// }

const getUser = (phone: UserProfile ['phone']) => {
    
}

const user: User = {
     id:4,
     name:"Felix",
    department:"Software Engineering",
   age:18

 }

// const getUser: () => User = () => {
//     const user: User = {
//     id:4,
//     name:"Felix",
//     department:"Software Engineering",
//     age:18

// }



// return user
// }
const students: Array<string> = ["Felix", "Cynthia", "Gentle"];
const scores: (number[]) = [0,3,4,5,6,6]





// user.age = 16;

const users: {
    name: string
    department: string
    id: number
    age:18
}[]=[
    {
        id:1,
         name:"Felix",
    department:"Software Engineering",
    age:18
    },

    {
        id:2,
         name:"Gloria",
    department:"Software Engineering",
    age:18
    }
]




const page = () =>{

    return <div>
    {users.map((user, index)=>(
    <div key={index} className="border"> 
        <p>{user.name}</p>
        <p>{user.department}</p>
        <p>{user.age}</p>
    </div>
    ))}
    </div>
}

export default page