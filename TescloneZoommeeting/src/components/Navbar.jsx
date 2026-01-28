import { useDispatch, useSelector } from "react-redux";

export default function Navbar() {
  const dispatch = useDispatch();
  const auth = useSelector(state => state.auth);
  const ui = useSelector(state => state.ui);

  return <div>Navbar</div>;
}


