import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import IComDashboard from './pages/IComDashboard';
import CreateIShop from './pages/CreateIShop';
import EditIShop from './pages/EditIShop';
import IShopDetailAdmin from './pages/IShopDetailAdmin';
import IShopSuccess from './pages/IShopSuccess';
import IComSettings from './pages/IComSettings';
import ManageAreasCategories from './pages/ManageAreasCategories';
import ManageMemberTiers from './pages/ManageMemberTiers';
import SortIShops from './pages/SortIShops';
import SetupICom from './pages/SetupICom';
import IComPublicLayout from './pages/IComPublicLayout';
import IShopPublicDetail from './pages/IShopPublicDetail';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="font-display text-text-primary-light dark:text-text-primary-dark min-h-screen bg-background-light dark:bg-background-dark">
        <Routes>
          <Route path="/" element={<IComDashboard />} />
          <Route path="/setup" element={<SetupICom />} />
          
          {/* Shop Management */}
          <Route path="/create-shop" element={<CreateIShop />} />
          <Route path="/create-shop/success" element={<IShopSuccess />} />
          <Route path="/shop/:id" element={<IShopDetailAdmin />} />
          <Route path="/shop/:id/edit" element={<EditIShop />} />
          
          {/* Settings */}
          <Route path="/settings" element={<IComSettings />} />
          <Route path="/settings/areas" element={<ManageAreasCategories />} />
          <Route path="/settings/tiers" element={<ManageMemberTiers />} />
          <Route path="/settings/sort" element={<SortIShops />} />
          
          {/* Public Views */}
          <Route path="/public" element={<IComPublicLayout />} />
          <Route path="/public/shop/:id" element={<IShopPublicDetail />} />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </HashRouter>
  );
};

export default App;