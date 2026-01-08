import React from 'react'

const Home = () => {

    const savedData = JSON.parse(localStorage.getItem("userFormData"));

  return (
    <div className="login-container">
      <h5>Hi <span>{savedData.name}!</span></h5>
      <img src='images/pongal_image.png' />
      <h1>Happy Pongal!</h1>
    </div>
  )
}

export default Home