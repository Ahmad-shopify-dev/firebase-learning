import { useState } from 'react'
import './App.css'


import Posts from './components/Posts'
import NavBar from './components/NavBar'
import { UserContext } from './context/UserContext'

function App() {

  return (
    <> 
      <UserContext>
        <NavBar />
        <Posts />
      </UserContext>
    </>
  )
}  

export default App
