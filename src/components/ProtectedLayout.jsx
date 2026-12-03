
import { Outlet } from "react-router";
import Navbar from "./Navbar";

function ProtectedLayout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default ProtectedLayout;

