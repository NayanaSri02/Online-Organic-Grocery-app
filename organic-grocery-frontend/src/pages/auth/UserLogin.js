import { useState } from "react";
import API from "../../api/api";
import { useNavigate } from "react-router-dom";

function UserLogin() {
  const [data, setData] = useState({});
  const navigate = useNavigate();

  const login = async () => {
    try {
      const res = await API.post("/auth/login", data);
      localStorage.setItem("token", res.data);
      navigate("/user");
    } catch {
      alert("Login Failed");
    }
  };

  return (
    <div>
      <h2>User Login</h2>
      <input placeholder="Email" onChange={(e)=>setData({...data,email:e.target.value})}/>
      <input type="password" placeholder="Password" onChange={(e)=>setData({...data,password:e.target.value})}/>
      <button onClick={login}>Login</button>
    </div>
  );
}

export default UserLogin;
