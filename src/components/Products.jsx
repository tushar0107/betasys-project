import axios from "axios";
import { useEffect, useState } from "react"
import { Product } from "../utilities/Product";
import { apiurl } from "../utilities/globals";
import { ErrorComponent } from "../utilities/ErrorComponent";
import { Loader } from "../utilities/loader";
import { useForm } from "react-hook-form";


export const Products = ()=>{
    const [products,setProducts] = useState([]);
    const [search,setSearch] = useState('');
    const [searchedProducts, setSearchedProducts] = useState([]);
    const [productPop,setProductPop] = useState('');
    const [error,setError] = useState(null);
    const [isLoading,setIsLoading] = useState(false);
    const {register,handleSubmit,reset,getValues} = useForm({defaultValues:{category:'',description:'',price:'',title:''}});

    // fetches products to display in the table
    useEffect(()=>{
        setIsLoading(true);
        axios.get(apiurl+'/products').then((res)=>{
            setProducts(res.data);
        }).catch((err)=>{
            setError({message:err.message});
        }).finally(()=>{
            setIsLoading(false);
        });
    },[]);

    // to search the products
    useEffect(()=>{
        const finder = setTimeout(()=>{
            const reg = new RegExp(search,'i');
            setSearchedProducts(products.filter((prod,key)=>{
                if(reg.test(prod.title)){
                    return prod;
                }
            }));
        },1000);
        return ()=>clearTimeout(finder);
    },[search]);

    // add new product in the table
    const addProduct = (data)=>{
        setProducts([...products,{...data,id:products.length+1}]);
        setProductPop('');
        resetForm();
    }

    // delete a product from the table
    const deleteProduct = (id)=>{
        setProducts(products.filter((prod)=>{
            return prod.id !== id;
        }));
    }

    // open popup to edit product from the table
    const editProduct = (product)=>{
        setProductPop('edit');
        reset(product);
    }

    // function to update product
    const updateProduct = (product)=>{
        let currProductIndex;
        for(let i=0;i<products.length;i++){
            if(products[i].id == product.id){
                currProductIndex = i;
            }
        }
        products[currProductIndex] = product;
        setProducts([...products]);
        setProductPop('');
        resetForm();
    }

    // resets the form data
    const resetForm = ()=>{
        const emptyValues = Object.keys(getValues()).reduce((acc, key) => {
            acc[key] = "";
            return acc;
        }, {});
        reset(emptyValues);
    }

    
    return(
        <div id="products-container">
            <div className="flex-between">
                <div className="flex-start">
                    <p>Search: </p>
                    <input type="search" className="input-field" value={search} onChange={(e)=>setSearch(e.target.value)}></input>
                </div>
                <button onClick={()=>setProductPop('add')}>Add</button>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Product Name</th>
                        <th>Price</th>
                        <th>Category</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        searchedProducts.length ? 
                            searchedProducts.map((item,ind)=>{
                                return (
                                    <Product product={item} ind={ind} key={ind} onEdit={editProduct} onDelete={deleteProduct}/>
                                )
                            }) :  products.map((item,ind)=>{
                                return (
                                    <Product product={item} ind={ind} key={ind} onEdit={editProduct} onDelete={deleteProduct}/>
                                )
                            })
                    }
                </tbody>
            </table>
            {error ? <ErrorComponent data={error}/>: null}
            {productPop !==''?<div className="product-popup-container">
                <form onSubmit={handleSubmit(productPop=='add'?addProduct :updateProduct)}>
                    <div className="flex-between">
                        <h4>{productPop=='add'?'Add':'Edit'} Product</h4>
                        <button type="button" className="plain-btn" onClick={()=>{resetForm();setProductPop('')}}>Close</button>
                    </div>
                    <label htmlFor="product-title">Product Title</label>
                    <input className="input-field" {...register("title", { required: true })}></input>
                    <label htmlFor="product-price">Product Price</label>
                    <input className="input-field" type="number" step={0.01} {...register("price", { required: true,valueAsNumber: true })}></input>
                    <label htmlFor="product-category">Product Category</label>
                    <input className="input-field" {...register("category", { required: true })}></input>
                    <label htmlFor="product-description">Product Description</label>
                    <textarea className="input-field" {...register("description")}></textarea>
                    <button type="submit" >{productPop=='add'?'Add':'Edit'} Product</button>
                </form>
            </div>:null}
            {isLoading ? <Loader/>:null}
        </div>
    )
}