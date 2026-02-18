import Card from "./Card";

function ProductList() {
  const products = [
    { id: 1, name: "Notebook", price: 2500 },
    { id: 2, name: "Pen", price: 300 },
    { id: 3, name: "Bag", price: 8000 }
  ];

  return (
    <>
      {products.map((product) => (
        <Card key={product.id} title={product.name}>
          <p>Price: {product.price} ₸</p>
        </Card>
      ))}
    </>
  );
}

export default ProductList;
