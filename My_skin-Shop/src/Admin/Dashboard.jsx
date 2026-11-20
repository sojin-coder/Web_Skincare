// src/Admin/Dashboard.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from "../context/AuthContext"; 
import { 
  Home, Grid, Sparkles, Award, Tag, Layers, ShoppingBag, 
  Users, BarChart3, Settings, LogOut, Menu, X, ChevronRight, 
  Bell, Search, Package, DollarSign, ShoppingCart, ArrowLeft,
  User as UserIcon 
} from 'lucide-react';

const Dashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState('Home');

  // ទាញ user និង logout មកប្រើ (លុប const user ស្ទួនចេញ)
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    if (logout) logout();
    navigate('/login');
  };

  const menuItems = [
    { id: 'Home', icon: <Home className="w-5 h-5" />, label: 'Home' },
    { id: 'Categories', icon: <Grid className="w-5 h-5" />, label: 'Categories' },
    { id: 'NewArrivals', icon: <Sparkles className="w-5 h-5" />, label: 'New Arrivals' },
    { id: 'BestSellers', icon: <Award className="w-5 h-5" />, label: 'Best Sellers' },
    { id: 'Brands', icon: <Tag className="w-5 h-5" />, label: 'Brands' },
    { id: 'Collections', icon: <Layers className="w-5 h-5" />, label: 'Collections' },
    { id: 'Order', icon: <ShoppingBag className="w-5 h-5" />, label: 'Order' },
    { id: 'User', icon: <Users className="w-5 h-5" />, label: 'User' },
    { id: 'Report', icon: <BarChart3 className="w-5 h-5" />, label: 'Report' },
    { id: 'Setting', icon: <Settings className="w-5 h-5" />, label: 'Setting' },
  ];

  const stats = [
    { 
      id: 1, 
      title: 'Total Revenue', 
      value: '$45,231.89', 
      change: '+20.1%', 
      icon: <DollarSign className="w-6 h-6 text-green-600" />,
      bg: 'bg-green-100'
    },
    { 
      id: 2, 
      title: 'Total Orders', 
      value: '1,234', 
      change: '+12.5%', 
      icon: <ShoppingCart className="w-6 h-6 text-blue-600" />,
      bg: 'bg-blue-100'
    },
    { 
      id: 3, 
      title: 'Total Products', 
      value: '856', 
      change: '+8.2%', 
      icon: <Package className="w-6 h-6 text-purple-600" />,
      bg: 'bg-purple-100'
    },
    { 
      id: 4, 
      title: 'Total Users', 
      value: '2,345', 
      change: '+15.3%', 
      icon: <Users className="w-6 h-6 text-orange-600" />,
      bg: 'bg-orange-100'
    },
  ];

  const recentOrders = [
    { id: 1, customer: 'John Doe', product: 'Byoma Serum', amount: '$45.50', status: 'Delivered', date: '2026-01-15' },
    { id: 2, customer: 'Jane Smith', product: 'Daily Saviour Cream', amount: '$22.75', status: 'Processing', date: '2026-01-14' },
    { id: 3, customer: 'Mike Johnson', product: 'Vitamin C Serum', amount: '$55.00', status: 'Shipped', date: '2026-01-13' },
    { id: 4, customer: 'Sarah Wilson', product: 'Retinol Night Cream', amount: '$48.00', status: 'Pending', date: '2026-01-12' },
  ];

  const getStatusColor = (status) => {
    const colors = {
      'Delivered': 'bg-green-100 text-green-800',
      'Processing': 'bg-yellow-100 text-yellow-800',
      'Shipped': 'bg-blue-100 text-blue-800',
      'Pending': 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-white shadow-lg transition-all duration-300 ease-in-out flex flex-col fixed h-full z-30`}>
        {/* Logo */}
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#782372] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            {isSidebarOpen && (
              <span className="font-bold text-lg text-gray-800">Skincare</span>
            )}
          </div>
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-1 rounded-lg hover:bg-gray-100"
          >
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 overflow-y-auto py-4">
          <div className="px-3 space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveMenu(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                  activeMenu === item.id
                    ? 'bg-[#782372] text-white shadow-md'
                    : 'text-gray-600 hover:bg-purple-50 hover:text-[#782372]'
                }`}
              >
                {item.icon}
                {isSidebarOpen && (
                  <span className="text-sm font-medium flex-1 text-left">
                    {item.label}
                  </span>
                )}
                {isSidebarOpen && activeMenu === item.id && (
                  <ChevronRight className="w-4 h-4" />
                )}
              </button>
            ))}
          </div>
        </nav>

        {/* Action Buttons (Back to Home & Logout) */}
        <div className="border-t p-3 space-y-1">
          <button 
            onClick={() => navigate('/')} 
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-100 transition-all duration-200"
          >
            <ArrowLeft className="w-5 h-5" />
            {isSidebarOpen && <span className="text-sm font-medium">Back to Home</span>}
          </button>

          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-600 hover:bg-red-50 transition-all duration-200"
          >
            <LogOut className="w-5 h-5" />
            {isSidebarOpen && <span className="text-sm font-medium">Log out</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className={`flex-1 ${isSidebarOpen ? 'ml-64' : 'ml-20'} transition-all duration-300`}>
        {/* Top Header */}
        <header className="bg-white shadow-sm px-6 py-4 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-4 flex-1">
            <h1 className="text-xl font-bold text-gray-800">Dashboard</h1>
            <div className="relative flex-1 max-w-md hidden md:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#782372] focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-lg hover:bg-gray-100">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#782372] rounded-full flex items-center justify-center text-white font-semibold text-sm">
                {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-medium text-gray-800">{user?.name || 'Admin User'}</p>
                <p className="text-xs text-gray-500">{user?.email || 'admin@skincare.com'}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {stats.map((stat) => (
              <div key={stat.id} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 font-medium">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</p>
                    <span className="text-xs text-green-600 font-medium">{stat.change}</span>
                  </div>
                  <div className={`${stat.bg} p-3 rounded-full`}>
                    {stat.icon}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-800">Recent Orders</h2>
              <button className="text-sm text-[#782372] hover:text-[#621d5d] font-medium">
                View All
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-4 text-sm text-gray-800 font-medium">#{order.id}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{order.customer}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{order.product}</td>
                      <td className="py-3 px-4 text-sm font-medium text-gray-800">{order.amount}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-500">{order.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;