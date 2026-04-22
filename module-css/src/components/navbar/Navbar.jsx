import React from 'react'
import styles from './Navbar.module.css'

const Navbar = () => {
  return (
    <div className={styles.navbar}>
        <h2>My App</h2>
        <p>Welcome to my app!</p>
        <button>Click me! </button>
    </div>
  )
}

export default Navbar