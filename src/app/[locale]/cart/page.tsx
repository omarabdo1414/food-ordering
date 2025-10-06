import CartItems from "./_components/CartItems";
import CheckoutForm from "./_components/CheckoutForm";

function Cart() {
  return (
    <main className="flex flex-col min-h-screen">
        <section className="section-gap">
            <div className="container">
                <h1 className="text-4xl font-bold text-primary text-center mb-10 italic">Cart</h1>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    <CartItems />
                    <CheckoutForm />
                </div>
            </div>
        </section>
    </main>
  )
}

export default Cart;