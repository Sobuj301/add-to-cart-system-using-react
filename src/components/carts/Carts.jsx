import Cart from "../cart/Cart";

const Carts = ({carts,handleRemove}) => {
    return (
        <div>
            <div className="overflow-x-auto">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Order No</th>
                            <th>Title</th>
                            <th>Price</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            carts.map((cart,index) =><Cart
                            index={index} 
                            cart={cart}
                            handleRemove={handleRemove}
                            key={index}></Cart>)
                        }
                        
                    </tbody>
                    {/* foot */}
                    <tfoot>
                        <tr>
                            <th>pcs</th>
                            <th>Total Bill</th>
                            <th>0 $</th>
                            <th></th>
                            <th></th>
                        </tr>
                    </tfoot>
                </table>
            </div>
        </div>
    );
};

export default Carts;