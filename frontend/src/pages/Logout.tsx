import { logout } from "../redux/auth/actions";
import { useAppDispatch } from "../hooks/useAppDispatch";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { isLoggedIn as authenticated } from "../redux/auth/selectors";

export default function Logout() {
  const dispatch = useAppDispatch();
  const isLoggedIn = useSelector(authenticated);

  useEffect(() => {
    dispatch(logout());

  }, [isLoggedIn]);

  return (
    <>
      <h2>Logout</h2>
    </>
  );
}
