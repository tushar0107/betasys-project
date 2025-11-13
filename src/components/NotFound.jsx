import { Link } from "react-router-dom"


export const NotFound = ()=>{
// showin this when any paht is not found in the routes (404 route)
    return (
        <div id="not-found-container">
            <h2>Sorry!! The path you have entered is incorrect</h2>
            <Link to="/products">Go to Products</Link>
        </div>
    )
}