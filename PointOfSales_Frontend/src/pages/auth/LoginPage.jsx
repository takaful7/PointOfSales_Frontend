import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

const LoginPage = () => {
    //state untuk menyimpan input user
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState('');

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault(); // mencegah reload  halaman
        setError('');
        setLoading(true);

        try {
            // 1. Tembak Api login dari BE
            const response = await api.post('/auth/login', {
                username: username,
                password: password
        })

        console.log("response backend: ",response.data)

        // ambil token 

        const token = response.data.data.token;

        if(token){
            localStorage.setItem('token', token);

            alert("Login Berhasil");

            navigate('/dashboard'); 
        } else {
            setError("Token tidak ditemukan di response");
        }

        } catch (err) {
            console.error("Login error:", err)
            const msg = err.response?.data?.message || "Gagal terhubung ke server " + err;
            setError(msg);
        } finally{
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-lg w-96 border-gray-200">
                <h2 className="text-2xl font-bold text-center text-blue-600 mb-6"> 
                    POS LOGIN
                </h2>

                {/*Pesan Error*/}
                {
                    error && (
                        <div className="bg-red-100 text-red-700 p-3 rounded text-sm text-center">
                            {error}
                        </div>
                    )
                }

                <form onSubmit={handleLogin}>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2">Nama Pengguna</label>
                        <input 
                        type="text" 
                        className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={username}
                        onChange={(e) =>setUsername(e.target.value)}
                        placeholder="Contoh: admin"
                        />
                    </div>

                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-bold mb-2">Password</label>
                        <input 
                        type="password" 
                        className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={password}
                        onChange={(e) =>setPassword(e.target.value)}
                        placeholder="pasword ...."
                        />
                    </div>

                    <button 
                        type="submit"
                        disabled={loading}
                        className={`w-full text-white font-bold py-2 px-4 rounded transition duration-200 
                            ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
                        >
                            {loading ? 'Sedang Masuk ...': 'Login'}
                    </button>
                </form>
            </div>
        </div>
    )
}

export default LoginPage;