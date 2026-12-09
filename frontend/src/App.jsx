
import { Navigate, Route, Routes } from 'react-router-dom';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Documents from './pages/Documents';

import DashboardLayout from './layouts/DashboardLayout';
import DocumentDetail from './pages/DocumentDetail';
import AddDocument from './pages/AddDocument';

function App() {
    const token = sessionStorage.getItem('accessToken');

    return (
        <Routes>
            <Route
                path="/"
                element={
                    <Navigate
                        to={token ? '/dashboard' : '/login'}
                        replace
                    />
                }
            />

            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />

            <Route element={<DashboardLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/documents" element={<Documents />} />
                <Route path="/documents/add" element={<AddDocument />} />
                <Route path="/documents/:id" element={<DocumentDetail />} />
                
            </Route>

            <Route
                path="*"
                element={<Navigate to="/" replace />}
            />
        </Routes>
    );
}

export default App;
