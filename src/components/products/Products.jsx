import Product from "../product/Product";

const Products = ({ products,handleAddToCart,carts }) => {

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {
                products.map((products,index) =><Product
                carts={carts} 
                product={products} 
                handleAddToCart={handleAddToCart}
                key={index}>

                </Product>)
            }
        </div>
    );
};

export default Products;