import React,{useContext} from "react";
import UserContext from "../Context/Usercontext";


export default function Profile(){
    const {User}=useContext(UserContext)
    if(!User) return <div>please login</div>
    return <div>welcome {User.username}</div>
}