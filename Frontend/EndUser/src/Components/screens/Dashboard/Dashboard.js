import React from "react";
import { useState } from "react";

export default function Dashboard() {
  const [stats] = useState([
    {
      id: 1,
      title: "Total Revenue",
      value: "$54,239",
      change: "+12.5%",
      trend: "up",
      icon: "bi-graph-up-arrow",
      color: "primary",
      bgColor: "rgba(13, 110, 253, 0.1)",
    },
    {
      id: 2,
      title: "Total Users",
      value: "8,549",
      change: "+23.1%",
      trend: "up",
      icon: "bi-people",
      color: "success",
      bgColor: "rgba(25, 135, 84, 0.1)",
    },
    {
      id: 3,
      title: "Total Orders",
      value: "3,129",
      change: "-2.3%",
      trend: "down",
      icon: "bi-cart",
      color: "warning",
      bgColor: "rgba(255, 193, 7, 0.1)",
    },
    {
      id: 4,
      title: "Conversion Rate",
      value: "3.24%",
      change: "+5.7%",
      trend: "up",
      icon: "bi-arrow-up-short",
      color: "info",
      bgColor: "rgba(13, 202, 240, 0.1)",
    },
  ]);

  const [recentOrders] = useState([
    {
      id: "#12345",
      customer: "John Doe",
      amount: "$234.50",
      status: "Completed",
      date: "2024-01-15",
      items: 3,
    },
    {
      id: "#12346",
      customer: "Jane Smith",
      amount: "$567.80",
      status: "Processing",
      date: "2024-01-15",
      items: 5,
    },
    {
      id: "#12347",
      customer: "Bob Johnson",
      amount: "$123.45",
      status: "Pending",
      date: "2024-01-14",
      items: 2,
    },
    {
      id: "#12348",
      customer: "Alice Brown",
      amount: "$789.00",
      status: "Completed",
      date: "2024-01-14",
      items: 4,
    },
    {
      id: "#12349",
      customer: "Charlie Wilson",
      amount: "$345.67",
      status: "Cancelled",
      date: "2024-01-13",
      items: 1,
    },
    {
      id: "#12350",
      customer: "Diana Prince",
      amount: "$890.12",
      status: "Processing",
      date: "2024-01-13",
      items: 6,
    },
  ]);

  const [topProducts] = useState([
    {
      name: "Wireless Headphones",
      sales: 1234,
      revenue: "$45,678",
      stock: 56,
      trend: "+15%",
    },
    {
      name: "Smart Watch",
      sales: 987,
      revenue: "$34,567",
      stock: 32,
      trend: "+8%",
    },
    {
      name: "Laptop Pro",
      sales: 756,
      revenue: "$67,890",
      stock: 18,
      trend: "-3%",
    },
    {
      name: "Tablet Air",
      sales: 543,
      revenue: "$23,456",
      stock: 45,
      trend: "+22%",
    },
    {
      name: "Smart Phone",
      sales: 432,
      revenue: "$54,321",
      stock: 27,
      trend: "+12%",
    },
  ]);

  const [activities] = useState([
    {
      id: 1,
      user: "John Doe",
      action: "placed a new order",
      target: "#12345",
      time: "5 minutes ago",
      avatar: "JD",
    },
    {
      id: 2,
      user: "Jane Smith",
      action: "updated profile",
      target: "",
      time: "12 minutes ago",
      avatar: "JS",
    },
    {
      id: 3,
      user: "Admin",
      action: "added new product",
      target: "Wireless Mouse",
      time: "25 minutes ago",
      avatar: "AD",
    },
    {
      id: 4,
      user: "Bob Wilson",
      action: "completed payment",
      target: "#12344",
      time: "1 hour ago",
      avatar: "BW",
    },
    {
      id: 5,
      user: "Alice Brown",
      action: "requested refund",
      target: "#12343",
      time: "2 hours ago",
      avatar: "AB",
    },
  ]);

  // Function to get status badge color
  const getStatusBadge = (status) => {
    switch (status) {
      case "Completed":
        return "bg-success text-white";
      case "Processing":
        return "bg-warning text-dark";
      case "Pending":
        return "bg-info text-white";
      case "Cancelled":
        return "bg-danger text-white";
      default:
        return "bg-secondary text-white";
    }
  };

  const headerTxt = (role) => {
    switch (role) {
      case "superAdmin":
        return "Super Admin";
      case "admin":
        return "Admin";
      case "user":
        return "User";
      default:
        return "Admin";
    }
  };

  return (
    <div>
      {/* Main Content */}
      <div className="col-md-12">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h4 className="mb-1">
              Welcome back, {headerTxt(localStorage.getItem("userRole"))}!
            </h4>
            <p className="text-muted mb-0">
              <i className="bi bi-calendar me-2"></i>
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
          <div>
            <button className="btn btn-outline-primary me-2">
              <i className="bi bi-download me-2"></i>
              Export
            </button>
            <button className="btn btn-primary">
              <i className="bi bi-plus-circle me-2"></i>
              New Report
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="row mb-4">
          {stats.map((stat) => (
            <div className="col-md-3 mb-3" key={stat.id}>
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <p className="text-muted small mb-1">{stat.title}</p>
                      <h3 className="mb-2">{stat.value}</h3>
                      <span
                        className={`badge ${stat.trend === "up" ? "bg-success" : "bg-danger"} bg-opacity-10 text-${stat.trend === "up" ? "success" : "danger"}`}
                      >
                        <i className={`bi bi-arrow-${stat.trend} me-1`}></i>
                        {stat.change}
                      </span>
                    </div>
                    <div
                      className={`p-3 rounded-3`}
                      style={{ backgroundColor: stat.bgColor }}
                    >
                      <i
                        className={`bi ${stat.icon} fs-3 text-${stat.color}`}
                      ></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="row mb-4">
          <div className="col-md-8 mb-3">
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-white border-0 py-3">
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">Revenue Overview</h5>
                  <div className="btn-group" role="group">
                    <button className="btn btn-outline-secondary btn-sm active">
                      Week
                    </button>
                    <button className="btn btn-outline-secondary btn-sm">
                      Month
                    </button>
                    <button className="btn btn-outline-secondary btn-sm">
                      Year
                    </button>
                  </div>
                </div>
              </div>
              <div className="card-body">
                {/* Simple bar chart representation with Bootstrap */}
                <div className="mb-4">
                  <div className="d-flex justify-content-between mb-2">
                    <span>Mon</span>
                    <span>Tue</span>
                    <span>Wed</span>
                    <span>Thu</span>
                    <span>Fri</span>
                    <span>Sat</span>
                    <span>Sun</span>
                  </div>
                  <div
                    className="d-flex justify-content-between align-items-end"
                    style={{ height: "200px" }}
                  >
                    {[65, 45, 85, 55, 75, 45, 60].map((height, index) => (
                      <div key={index} style={{ width: "12%" }}>
                        <div
                          className="bg-primary rounded-top"
                          style={{ height: `${height}px`, minHeight: "30px" }}
                        ></div>
                        <div className="text-center mt-2 small">
                          ${height}00
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-white border-0 py-3">
                <h5 className="mb-0">Sales by Category</h5>
              </div>
              <div className="card-body">
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span>Electronics</span>
                    <span className="text-primary">45%</span>
                  </div>
                  <div className="progress">
                    <div
                      className="progress-bar bg-primary"
                      style={{ width: "45%" }}
                    ></div>
                  </div>
                </div>
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span>Clothing</span>
                    <span className="text-success">30%</span>
                  </div>
                  <div className="progress">
                    <div
                      className="progress-bar bg-success"
                      style={{ width: "30%" }}
                    ></div>
                  </div>
                </div>
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span>Books</span>
                    <span className="text-info">15%</span>
                  </div>
                  <div className="progress">
                    <div
                      className="progress-bar bg-info"
                      style={{ width: "15%" }}
                    ></div>
                  </div>
                </div>
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span>Home & Garden</span>
                    <span className="text-warning">10%</span>
                  </div>
                  <div className="progress">
                    <div
                      className="progress-bar bg-warning"
                      style={{ width: "10%" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tables Row */}
        <div className="row">
          <div className="col-md-8 mb-3">
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-white border-0 py-3">
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">Recent Orders</h5>
                  <button className="btn btn-link text-primary text-decoration-none">
                    View All <i className="bi bi-arrow-right"></i>
                  </button>
                </div>
              </div>
              <div className="card-body p-0">
                <div className="table-responsive">
                  <table className="table table-hover mb-0">
                    <thead className="bg-light">
                      <tr>
                        <th className="border-0 px-4 py-3">Order ID</th>
                        <th className="border-0 px-4 py-3">Customer</th>
                        <th className="border-0 px-4 py-3">Items</th>
                        <th className="border-0 px-4 py-3">Amount</th>
                        <th className="border-0 px-4 py-3">Status</th>
                        <th className="border-0 px-4 py-3">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentOrders.map((order, index) => (
                        <tr key={index}>
                          <td className="px-4 py-3 fw-medium">{order.id}</td>
                          <td className="px-4 py-3">{order.customer}</td>
                          <td className="px-4 py-3">{order.items}</td>
                          <td className="px-4 py-3">{order.amount}</td>
                          <td className="px-4 py-3">
                            <span
                              className={`badge ${getStatusBadge(order.status)}`}
                            >
                              {order.status}
                            </span>
                          </td>
                          <td className="px-4 py-3">{order.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-white border-0 py-3">
                <h5 className="mb-0">Recent Activities</h5>
              </div>
              <div className="card-body p-0">
                <ul className="list-group list-group-flush">
                  {activities.map((activity) => (
                    <li
                      key={activity.id}
                      className="list-group-item border-0 py-3"
                    >
                      <div className="d-flex align-items-center">
                        <div className="flex-shrink-0">
                          <div className="bg-primary bg-opacity-10 rounded-circle p-3">
                            <span className="fw-bold text-primary">
                              {activity.avatar}
                            </span>
                          </div>
                        </div>
                        <div className="flex-grow-1 ms-3">
                          <p className="mb-1">
                            <span className="fw-bold">{activity.user}</span>{" "}
                            {activity.action}
                            {activity.target && (
                              <span className="fw-medium text-primary">
                                {" "}
                                {activity.target}
                              </span>
                            )}
                          </p>
                          <small className="text-muted">
                            <i className="bi bi-clock me-1"></i>
                            {activity.time}
                          </small>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Top Products Card */}
            <div className="card border-0 shadow-sm mt-3">
              <div className="card-header bg-white border-0 py-3">
                <h5 className="mb-0">Top Products</h5>
              </div>
              <div className="card-body">
                {topProducts.map((product, index) => (
                  <div key={index} className="mb-3">
                    <div className="d-flex justify-content-between mb-1">
                      <span className="fw-medium">{product.name}</span>
                      <span className="text-success small">
                        {product.trend}
                      </span>
                    </div>
                    <div className="d-flex justify-content-between small text-muted mb-1">
                      <span>{product.sales} sales</span>
                      <span>{product.revenue}</span>
                    </div>
                    <div className="progress">
                      <div
                        className="progress-bar bg-primary"
                        style={{ width: `${(product.sales / 1500) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
