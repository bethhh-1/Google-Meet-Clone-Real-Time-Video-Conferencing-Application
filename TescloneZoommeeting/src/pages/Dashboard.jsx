import { useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";

export default function Dashboard() {
  const dispatch = useDispatch();

  return (
    <div>
      <h2 className="p-6">Dashboard</h2>
      <button  className="text-2xl font-bold" onClick={() => dispatch(logout())}>Logout</button>
    </div>
  );
}
