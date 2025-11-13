import axios from "axios";
import { useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../store/userSlice";
import { apiurl } from "../utilities/globals";
import { ErrorComponent } from "../utilities/ErrorComponent";


export const Login = ()=>{
    const [username,setUsername] = useState('');
    const [password,setPassword] = useState('');
    const [isLoading,setIsLoading] = useState(false);
    const [error,setError] = useState(null);
    const dispatch = useDispatch();

    const submitForm = (e)=>{
        e.preventDefault();
        setIsLoading(true);
        axios.post(apiurl+'/auth/login',{username,password}).then((res)=>{
            dispatch(login({token:res.data.token}));
        }).catch((err)=>{
            setError({message:err.message});
        }).finally(()=>{
            setIsLoading(false);
        });
    }

    return(
        <div id="login-container">
            <form>
                <label htmlFor="username">Username</label>
                <input type="text" id="username" className="input-field" value={username} onChange={(e)=>setUsername(e.target.value)} />
                <label htmlFor="password">Password</label>
                <input type="password" id="password" className="input-field" value={password} onChange={(e)=>setPassword(e.target.value)} />
                <button type="button" className="btn" onClick={submitForm} disabled={isLoading}>Login</button>
                {error && <ErrorComponent data={error}/>}
            </form>
        </div>
    );
}