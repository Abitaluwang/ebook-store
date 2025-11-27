import React from "react";
import { Link } from "react-router-dom";
export default function AdminDashboardLayout({ children }) {
    return (
        <div>
            <aside>
                <h3>Admin Menu</h3>
                <nav>
                    <ul>
                        <li><Link to= "/admin/dashboard">Dashboard</Link></li>
                        <li><Link to="/admin/review-queue">Review Queue</Link></li>
                        <li><Link to="/admin/approvals">Approvals</Link></li>
                    </ul>
                </nav>
            </aside>
            <main>{children}</main>
            </div>
    )}