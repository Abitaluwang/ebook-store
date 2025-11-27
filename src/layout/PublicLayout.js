import React from "react";
// import Navbar from "../components/Navbar";

export default function PublicLayout({ children }) {
    return (
        <div>
            {/* <Navbar /> */}
            <main>{children}</main>
            <footer>&copy; {new Date().getFullYear()} My Book App</footer>
            </div>
    );
}