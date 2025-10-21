import {useState} from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Cartwidget from './components/Cartwidget'
import ItemListContainer from './components/ItemListContainer'
function App() {
  return (
  <>
    <Navbar />
    <ItemListContainer prop = 'Mateamos?' />
  </>
  )
};

export default App
