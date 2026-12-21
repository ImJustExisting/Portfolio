import { Outlet } from "react-router-dom";
import Footer from "../components/footer/footer";
import "./RootLayout.css";

export default function RootLayout() {
  return (
    <>
      <div className="app-shell">
        <main className="app-main">
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  );
}