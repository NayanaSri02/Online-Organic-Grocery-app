import { useState } from "react";
import API from "../../api/api";
import { useNavigate } from "react-router-dom";

function UserRegister() {
  const [data, setData] = useState({});
  const navigate = useNavigate();

  const register = async () => {
    await API.post("/auth/register", data);
    alert("User Registered");
    navigate("/user-login");
  };

  return (
    <div>
      <h2>User Register</h2>
      <input placeholder="Name" onChange={(e)=>setData({...data,name:e.target.value})}/>
      <input placeholder="Email" onChange={(e)=>setData({...data,email:e.target.value})}/>
      <input type="password" placeholder="Password" onChange={(e)=>setData({...data,password:e.target.value})}/>
      <button onClick={register}>Register</button>
    </div>
  );
}

export default UserRegister;
