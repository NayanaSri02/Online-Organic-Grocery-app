import { useState } from "react";
import API from "../../api/api";
import { useNavigate } from "react-router-dom";

function AdminRegister() {
  const [data, setData] = useState({});
  const navigate = useNavigate();

  const register = async () => {
    await API.post("/auth/register", data);
    alert("Admin Registered (use email with 'admin')");
    navigate("/admin-login");
  };

  return (
    <div>
      <h2>Admin Register</h2>
      <input placeholder="Name" onChange={(e)=>setData({...data,name:e.target.value})}/>
      <input placeholder="Email" onChange={(e)=>setData({...data,email:e.target.value})}/>
      <input type="password" placeholder="Password" onChange={(e)=>setData({...data,password:e.target.value})}/>
      <button onClick={register}>Register</button>
    </div>
  );
}

export default AdminRegister;
