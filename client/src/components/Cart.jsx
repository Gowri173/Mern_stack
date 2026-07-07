import { useEffect, useState } from "react";
import API from "../api/axios";

function Cart() {
    const [cart, setCart] = useState(null);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCart();
    }, []);

    const fetchCart = async () => {
        try {
            const res = await API.get("/cart");
            setCart(res.data);
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    const fetchUser = async () => {
        try {
            const res = await API.get("/users/me");
            setUser(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    // ✅ Total calculation
    const getTotal = () => {
        if (!cart || !cart.item) return 0;

        return cart.item.reduce((total, item) => {
            return total + item.productId.price * item.quantity;
        }, 0);
    };
    const handleCheckout = async () => {
        if (!cart?.item?.length) return;

        try {
            const totalAmount = getTotal();
            const payload = {
                orderItems: cart.item.map((item) => ({
                    name: item.productId.name,
                    user: user?._id,
                    quantity: item.quantity,
                    image: item.productId.image,
                    price: item.productId.price,
                    product: item.productId._id,
                })),
                shippingAddress: {
                    address: "N/A",
                    city: "N/A",
                    postalCode: "000000",
                    country: "India",
                },
                paymentMethod: "Cash on Delivery",
                itemsPrice: totalAmount,
                shippingPrice: 0,
                taxPrice: 0,
                totalPrice: totalAmount,
            };

            const res = await API.post("/orders", payload);
            if (res.status === 201) {
                alert("Order placed successfully!");
                fetchCart();
                removeItem(); // Clear cart after successful order
            }
        } catch (err) {
            console.log(err);
            alert(err?.response?.data?.message || "Failed to place order.");
        }
    };

    const removeItem = (id) => {
        API.post("/cart/remove", { productId: id })
            .then((res) => {
                if (res.status == 200) {
                    fetchCart(); // Refresh cart after removal
                }
            })
            .catch((err) => {
                console.log(err);
            });
    };
    return (
        <div className="container mt-5">
            <h2>Your Cart</h2>

            {loading ? (
                <p>Loading...</p>
            ) : !cart || !cart.item || cart.item.length === 0 ? (
                <p>No items in cart</p>
            ) : (
                <>
                    {cart.item.map((item) => (
                        <div key={item._id} className="card p-3 mb-3">
                            <div className="d-flex justify-content-between align-items-center">

                                <div>
                                    <h5>{item.productId.name}</h5>
                                    <p>₹{item.productId.price}</p>
                                    <p>Qty: {item.quantity}</p>
                                    <button className="btn btn-danger btn-sm" onClick={() => removeItem(item.productId._id)}>Remove</button>
                                </div>

                                <img
                                    src={item.productId.image}
                                    alt={item.productId.name}
                                    style={{ width: "80px", height: "80px", objectFit: "cover" }}
                                />
                            </div>
                        </div>
                    ))}

                    <div className="card p-3">
                        <h4>Total: ₹{getTotal()}</h4>
                    </div>
                    <button className="btn btn-primary mt-3" onClick={handleCheckout}>
                        Checkout
                    </button>
                </>
            )}
        </div>
    );
}

export default Cart;