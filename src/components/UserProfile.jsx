import { useState } from "react"
import { useDispatch, useSelector } from "react-redux";
import { updateUserData } from "../store/userSlice";

{/* disaplay user data */}
export const UserProfile = ()=>{
    const user = useSelector((state)=>state.user);
    const [name,setName] = useState(user.name || '');
    const [email,setEmail] = useState(user.email || '');
    const dispatch = useDispatch();

    const saveDetails = ()=>{
        dispatch(updateUserData({name:name,email:email}));
    }
    

    return(
        <div id="user-profile">
            {user.profile == null?<form>
                <label htmlFor="name">Name</label>
                <input type="text" id="name" className="input-field" value={name} onChange={(e)=>setName(e.target.value)} />
                <label htmlFor="email">Email</label>
                <input type="email" id="email" className="input-field" value={email} onChange={(e)=>setEmail(e.target.value)} />
                <button type="button" className="btn" onClick={saveDetails}>Save</button>
            </form>:
            <div>
                <p>Name: {user.profile.name}</p>
                <p>Email: {user.profile.email}</p>
            </div>}
        </div>
    )
}