function Product({ p }) {
    return (
        <div style={{"border":"1px solid black","width":"100%"}}>
            <img src={p.image} style={{"maxWidth":"100%","margin":"auto"}}></img>
            <p>{p.title}</p>
        </div>
    )
}

export default Product