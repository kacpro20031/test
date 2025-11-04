import React from 'react'

const ProductsList = ({products, onDelete, onEdit}) => {
  return (
    <div>
      <ul>
        {products.map((product) => (
          <li key={product._id}>
            <div>
              <p>{product.name} {product.price} {product.category} {product.weight}</p>
            </div>
            <button onClick={() => onDelete(product._id)}>Delete</button>
            <button onClick={() => onEdit(product)}>Edit</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ProductsList
