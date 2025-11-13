
export const Product = ({product,ind,onEdit,onDelete})=>{


    return (
        <tr className="product-item" key={ind}>
            <td>{product.id}</td>
            <td>{product.title}</td>
            <td>{product.category}</td>
            <td>{product.price}/-</td>
            <td>
                <button className="plain-btn" onClick={()=>onEdit(product)}>Edit</button>
                <button className="plain-btn" onClick={()=>onDelete(product.id)}>Delete</button>
            </td>
        </tr>
    );
}