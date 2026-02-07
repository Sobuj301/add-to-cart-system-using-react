import React from 'react';

const Cart = ({ cart,index,handleRemove}) => {
    const {id,title,price} = cart ;
    return (
            <tr>
                <td>
                   {index + 1}
                </td>
                <td>
                  {title}
                </td>
                <td>{price}</td>
                <th>
                    <button onClick={()=>handleRemove(id)} className="btn btn-ghost btn-xs">x</button>
                </th>
               
            </tr>
       
    );
};

export default Cart;