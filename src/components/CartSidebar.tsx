const CartSidebar = () => {
  return (
    <div className="fixed right-0 top-0 w-[350px] h-full bg-white shadow-lg p-4">
      <h2 className="text-xl font-bold mb-4">Your Cart</h2>

      <div className="flex justify-between">
        <span>Total</span>
        <span>$120</span>
      </div>

      <button className="mt-4 w-full bg-black text-white py-2 rounded">
        Checkout
      </button>
    </div>
  );
};

export default CartSidebar;