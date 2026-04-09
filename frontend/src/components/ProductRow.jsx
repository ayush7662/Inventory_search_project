function ProductRow({ item }) {
  return (
    <tr>
      <td>{item.productName}</td>
      <td>{item.category}</td>
      <td>{item.supplier}</td>
      <td>${Number(item.price).toFixed(2)}</td>
    </tr>
  );
}

export default ProductRow;
