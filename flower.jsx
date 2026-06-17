function Flower({ flower, addToCart }) {
  return (
    <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
      <img
        src={flower.image}
        alt={flower.name}
        className="w-full h-60 object-cover"
      />

      <div className="p-5">
        <div className="flex justify-between">
          <h2 className="font-bold text-2xl">
            {flower.name}
          </h2>

          <span className="bg-green-100 text-green-600 px-3 py-1 rounded-xl">
            {flower.price}
          </span>
        </div>

        <div className="flex justify-between mt-5">
          <div>
            ⭐ {flower.rating}
          </div>

          <button
            onClick={() => addToCart(flower)}
            className="bg-blue-900 text-white px-5 py-2 rounded-xl"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default Flower;