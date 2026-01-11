import React from "react";
import { Link, useNavigate } from "react-router-dom";
import swal from "sweetalert2";
import  { FaHome, FaBox, FaUserFriends,FaSignOutAlt, FaChartBar} from "react-icons/fa";

const SideBar = () => {
    const navigate = useNavigate()
    const handleLogout = () => {
        swal.fire({
            title: 'Yakin ingin logout?',
            text: "Anda akan diarahkan ke halaman login",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Ya, Logout!',
            cancelButtonText: 'Batal'
        }).then((result) => {
            if (result.isConfirmed) {
                localStorage.removeItem('token');
                swal.fire({
                    title: 'Logout Berhasil',
                    text: 'Sampai jumpa lagi!',
                    icon: 'success',
                    timer: 1500,
                    showConfirmButton: false
                });
                navigate('/login',{replace: true});
            };
        });
    }
    return (
        <div className="bg-gray-800 text-white w-64 min-h-screen flex flex-col transition-all duration-300">
      {/* Header Sidebar */}
      <div className="h-16 flex items-center justify-center border-b border-gray-700">
        <h1 className="text-2xl font-bold tracking-wider">POS SYSTEM</h1>
      </div>

      {/* Menu List */}
      <nav className="flex-1 px-2 py-4 space-y-2">
        <Link to="/dashboard" className="flex items-center px-4 py-3 hover:bg-gray-700 rounded transition-colors">
            <FaHome className="mr-3" /> Dashboard
        </Link>
        
        <Link to="/products" className="flex items-center px-4 py-3 hover:bg-gray-700 rounded transition-colors">
            <FaBox className="mr-3" /> Produk
        </Link>

        <Link to="/categories" className="flex items-center px-4 py-3 hover:bg-gray-700 rounded transition-colors">
            <FaBox className="mr-3" /> Kategori
        </Link>

        <Link to="/tags" className="flex items-center px-4 py-3 hover:bg-gray-700 rounded transition-colors">
            <FaBox className="mr-3" /> Tag
        </Link>


        {/* Menu dummy buat pemanis */}
        <div className="px-4 py-3 text-gray-500 cursor-not-allowed flex items-center">
             <FaUserFriends className="mr-3" /> Pelanggan (Soon)
        </div>
        <div className="px-4 py-3 text-gray-500 cursor-not-allowed flex items-center">
             <FaChartBar className="mr-3" /> Laporan (Soon)
        </div>
      </nav>

      {/* Footer Sidebar: Tombol Logout */}
      <div className="p-4 border-t border-gray-700">
        <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center bg-red-600 hover:bg-red-700 text-white py-2 rounded transition-colors shadow-lg"
        >
            <FaSignOutAlt className="mr-2" /> Logout
        </button>
      </div>
    </div>
    );
    
};

export default SideBar;