import React, { useEffect } from 'react'

const ProductForm = ({onCreate, onUpdate, editingProduct}) => {
  const [name, setName] = React.useState("");
  const [price, setPrice] = React.useState("");
  const [category, setCategory] = React.useState("");
  const [weight, setWeight] = React.useState("");

  useEffect(() => {
    if (editingProduct) {
      setName(editingProduct.name);
      setPrice(editingProduct.price);
      setCategory(editingProduct.category);
      setWeight(editingProduct.weight);
    }
  }, [editingProduct])

  const handleSubmit = e => {
    e.preventDefault();
    const productData = {
      name,
      price,
      category,
      weight,
    };

    if (editingProduct) {
      onUpdate(editingProduct._id, productData)
    }
    else {
      onCreate(productData);
    }
    setName(""); setPrice(""); setCategory(""); setWeight("");
  }

  return (
    <div className='flex justify-center items-center flex-col font-mono'>
      <h1>Product form</h1>
      <form onSubmit={handleSubmit} className='p-3 border-2 border-solid border-violet-950 rounded-2xl bg-violet-300 grid grid-cols-3 gap-3'>
        <label className='text-left' htmlFor='productName'>Product name:</label>
        <input className='border-2 border-violet-950 col-span-2' name='productName' type='text' id='productName' value={name} placeholder='e.g. Apple' onChange={e => setName(e.target.value)}/>

        <label className='text-left' htmlFor='productPrice'>Product price:</label>
        <input className='border-2 col-span-2 border-violet-950' name='productPrice' type='number' id='productPrice' value={price} placeholder='e.g. 1.30' onChange={e => setPrice(e.target.value)}/>

        <label className='text-left' htmlFor='productCategory'>Product category:</label>
        <input className='border-2 col-span-2 border-violet-950' name='productCategory' type='text' id='productCategory' value={category} placeholder='e.g. Fruits' onChange={e => setCategory(e.target.value)}/>

        <label className='text-left' htmlFor='productWeight'>Product weight (g):</label>
        <input className='border-2 col-span-2 border-violet-950' name='productWeight' type='number' id='productWeight' value={weight} placeholder='(Optional) e.g. 150' onChange={e => setWeight(e.target.value)}/>

        <button className='text-3xl  col-span-3 cursor-pointer rounded-2xl bg-violet-500 text-violet-950 justify-self-center py-1 px-4 hover:bg-violet-600 transition'>{editingProduct ? "Edit" : "Add"}</button>
      </form>
    </div>
  )
}

export default ProductForm
