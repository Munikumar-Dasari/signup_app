import {React, useState }from 'react'
import { Link, useNavigate } from 'react-router-dom';


const Signup = () => {

    // hide/show password
    const [password, setPassword] = useState(false);
    const [confirsPassword, setConfirmPassword] = useState(false);

    const [name, setName] = useState("");
    const [mail, setMail] = useState("");
    const [passText, setPassText] = useState("");
    const [confirmPassText, setConfirmPassText] = useState("");

    // error
    const [error, setError] = useState("");

    const navigate = useNavigate();

    

    const handleForm = (e) => {
        e.preventDefault();

        if (!name || !mail || !passText || !confirmPassText) {
            setError("All fields are required");
            return;
        }

        if (passText !== confirmPassText) {
            setError("Password and Confirm Password do not match");
            return;
        }

        const newUser = {
            name,
            mail,
            password: passText,
        };

        localStorage.setItem("userFormData", JSON.stringify(newUser));
        console.log(newUser);
        alert("Profile Created Successfully. Please Login")
        navigate("/");

    };

  return (
    <form className="login-container" onSubmit={handleForm}>
      <h2>Sign Up</h2>

      <div className="input-group">
        <label>Username</label>
        <input type="text" id='name' value={name} onChange={(e)=>setName(e.target.value)} placeholder="Type your username" />
      </div>

      <div className="input-group">
        <label>E-mail</label>
        <input type="email" id='mail' value={mail} onChange={(e)=>setMail(e.target.value)} placeholder="Type your E-mail" />
      </div>

      <div className="input-group">
        <label>Password</label>
        <input type={password ? "text" : "password"} id='password' value={passText} onChange={(e)=>setPassText(e.target.value)} placeholder="Type your password" />
        <i className={`fa-regular ${password ? 'fa-eye-slash':'fa-eye'}`} onClick={()=>setPassword(!password)}></i>
      </div>
      <div className="input-group">
        <label>Confirm Password</label>
        <input type={confirsPassword ? "text" : "password"} id='confirmPassword' value={confirmPassText} onChange={(e)=>setConfirmPassText(e.target.value)} placeholder="Type your confirm password" />
        <i className={`fa-regular ${confirsPassword ? 'fa-eye-slash':'fa-eye'}`} onClick={()=>setConfirmPassword(!confirsPassword)}></i>
      </div>
      {error && <p className='errorMsg'>*{error}</p>}

      <button className="btn-login">Sign Up</button>
      <div className="info-div">
        <p>Already have an account?<Link to='/'>Login here.</Link></p>
      </div>
    </form>
  )
}

export default Signup