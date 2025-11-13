

export const ErrorComponent = ({data})=>{

    return(
        <div className="error">
            <span>{data.message}</span>
        </div>
    )
}