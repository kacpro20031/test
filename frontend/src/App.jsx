import { useState, useEffect } from "react"
import ProductForm from "./components/ProductForm"
import ProductsList from "./components/ProductsList"
import {getProducts, createProduct, updateProduct, deleteProduct} from './api.js'

function App() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);

  const fetchProducts = async () => {
    try {
      const res = await getProducts();
      setProducts(res.data);
    } catch (error) {
      console.log("Error fetching products: ", error)
    }
  }

  useEffect(() => {
    fetchProducts();
  }, [])

  const handleCreate = async (product) => {
    try {
      await createProduct(product);
      fetchProducts();
    } catch (error) {
      console.log("Error creating product: ", error)
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteProduct(id);
      fetchProducts();
    } catch (error) {
      console.log("Error deleting product: ", error)
    }
  }

  const handleUpdate = async (id, product) => {
    try {
      await updateProduct(id, product);
      setEditingProduct(null);
      fetchProducts();
    } catch (error) {
      console.log("Error editing product: ", error)
    }
  }

  return (
    <>
      <ProductForm onCreate={handleCreate} onUpdate={handleUpdate} editingProduct={editingProduct}/>
      <ProductsList products={products} onDelete={handleDelete} onEdit={setEditingProduct}/>
    </>
  )
}

export default App
