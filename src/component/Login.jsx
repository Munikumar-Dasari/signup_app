import {React, useState} from 'react'
import { Link, useNavigate } from 'react-router-dom';

const login = () => {

  const [password, setPasswrod] = useState(false)

  const [name, setName] = useState("");
  const [passText, setPassText] = useState("");

  const [error, setError] = useState("")

  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault();

    const savedData = JSON.parse(localStorage.getItem("userFormData"));

    if (!savedData) {
      alert("No user found. Please register first.");
      navigate("/signup")
    }

    if(!name || !passText){
      setError("All fields are required");
      return;
    }

    if (name === savedData.name && passText === savedData.password) {
      navigate("/home")
    } else {
      setError("Invalid username or password");
    }
  };



  return (
    <form className="login-container" onSubmit={handleLogin}>
      <h2>Login</h2>


      <div className="input-group">
        <label>Username</label>
        <input type="text" onChange={(e)=>setName(e.target.value)} placeholder="Type your username" />
      </div>


      <div className="input-group">
        <label>Password</label>
        <input type={password ? 'text':'password'} onChange={(e)=>setPassText(e.target.value)} placeholder="Type your password" />
        <i className={`fa-regular ${password ? 'fa-eye-slash':'fa-eye'}`} onClick={()=>setPasswrod(!password)}></i>
      </div>

      {error && <p className='errorMsg'>*{error}</p>}


      <button className="btn-login">LOGIN</button>


      <div className="info-div">
        <p>Don't have an account? <Link to='/signup'>Sign up here.</Link></p>
      </div>

      
    </form>
  )
}

export default login