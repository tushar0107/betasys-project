import { Link, } from "react-router-dom";
import { UserProfile } from "./UserProfile";


// Dashboard page
export const Dashboard = ()=>{
    return(
        <div id="dashboard">
            <main>
                <Link to="/products">Go to Products</Link>
                <UserProfile/>
            </main>
        </div>
    );
}