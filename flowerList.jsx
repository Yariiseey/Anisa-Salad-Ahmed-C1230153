import flowers from "./data";
import Flower from "./flower";

function FlowerList({addToCart}) {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {flowers.map((flower) => (
        <Flower
          key={flower.id}
          flower={flower}
          addToCart={addToCart}
        />
      ))}
    </div>
  );
}

export default FlowerList;