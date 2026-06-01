import React, { useState } from 'react'
import ProductList from './components/ProductList'
import DarkModeToggle from './components/DarkModeToggle'
import Cart from './components/Cart'

const App = () => {
  // 1. State for dark mode toggle (boolean)
  const [darkMode, setDarkMode] = useState(false)

  // 2. State for cart management (array of product objects)
  const [cartItems, setCartItems] = useState([])

  // 3. State for category filtering (defaults to "all")
  const [selectedCategory, setSelectedCategory] = useState('all')

  // Handler to add a product to the cart array
  const handleAddToCart = (product) => {
    setCartItems((prevItems) => [...prevItems, product])
  }

  // Optional: Apply a class or style block dynamically if you attempt the CSS challenge
  const appStyle = {
    backgroundColor: darkMode ? '#121212' : '#ffffff',
    color: darkMode ? '#ffffff' : '#000000',
    minHeight: '100vh',
    padding: '20px'
  }

  return (
    <div style={appStyle}>
      <h1>🛒 Shopping App</h1>
      <p>
        Welcome! Your task is to implement filtering, cart management, and dark
        mode.
      </p>

      {/* Render DarkModeToggle with hooks */}
      <DarkModeToggle darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Category filter dropdown managed by state */}
      <div style={{ margin: '20px 0' }}>
        <label htmlFor="category-select">Filter by Category: </label>
        <select
          id="category-select"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="all">All</option>
          <option value="Fruits">Fruits</option>
          <option value="Dairy">Dairy</option>
        </select>
      </div>

      {/* Pass the category state and add-to-cart handler down */}
      <ProductList 
        selectedCategory={selectedCategory} 
        onAddToCart={handleAddToCart} 
      />

      {/* Render Cart and pass down the array of added items */}
      <Cart cartItems={cartItems} />
    </div>
  )
}

export default App