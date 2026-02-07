import React from 'react';

const Product = ({product,handleAddToCart,carts}) => {
    const {title,price,image,description,id} = product

    const isCarted = carts.find(cart =>cart.id === id)

    return (
        <div>
            <div className="card bg-base-100 shadow-sm">
                <figure className="px-10 pt-10">
                    <img
                        src={image}
                        alt="Shoes"
                        className="rounded-xl" />
                </figure>
                <div className="card-body items-center text-center">
                    <h2 className="card-title">{title}</h2>

                    <p>Price:{price}</p>
                    <p>{description.slice(0,100)}</p>
                    <div className="card-actions">
                        <button disabled={isCarted} onClick={()=>handleAddToCart(product)} className={`btn ${isCarted ? "" : "bg-green-600"}`}>Add To Cart</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Product;