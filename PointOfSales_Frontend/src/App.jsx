import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom';

import DashboardPage from './pages/dashboard/DashboardPage';
import LoginPage from './pages/auth/LoginPage';
import CategoryListPage from './pages/Categories/CategoryListPage';
import CategoryFormPage from './pages/Categories/CategoryFormPage';
import ProtectedRoute from './components/ProtectedRoute';
import ProductListPage from './pages/products/ProductListPage';
import ProductFormPage from './pages/products/ProductFormPage';
import TagListPage from './pages/tags/TagListPage';

function App(){
  return (
    <BrowserRouter>
    <Routes>
      {/*TODO: nanti dipasang login di path"/" */}
      <Route path="/login" element={
        <LoginPage/>
      }/>
      <Route element={<ProtectedRoute/>}>
       <Route path="/" element={<DashboardPage/>}/>
      <Route path="/dashboard" element={<DashboardPage/>}/>
      <Route path="/products" element={<ProductListPage/>}/>
      <Route path="/products/new" element={<ProductFormPage/>}/>
      <Route path="/categories" element={<CategoryListPage/>}/>
      <Route path="/categories/new" element={<CategoryFormPage/>}/>
      <Route path="/tags" element={<TagListPage/>}/>
      </Route>
    </Routes>
    </BrowserRouter>
  )
}

export default App