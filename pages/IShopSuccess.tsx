import React from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

const IShopSuccess: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden bg-background-light dark:bg-background-dark text-text-primary-light dark:text-text-primary-dark">
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between">
        <button onClick={() => navigate('/')} aria-label="Close" className="flex size-10 shrink-0 items-center justify-center rounded-full">
          <span className="material-symbols-outlined text-2xl">close</span>
        </button>
      </div>
      <div className="flex flex-col items-center justify-center flex-grow px-4 text-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-success/10 mb-6">
          <span className="material-symbols-outlined text-success" style={{ fontSize: '64px' }}>check_circle</span>
        </div>
        <h1 className="tracking-tight text-3xl font-bold leading-tight pb-4">Tạo iShop thành công!</h1>
        <div className="w-full max-w-md bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl shadow-sm p-4 my-8">
          <div className="flex justify-between gap-x-6 py-3 border-b border-border-light dark:border-border-dark">
            <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-normal leading-normal">Tên iShop</p>
            <p className="text-sm font-medium leading-normal text-right">iShop Cầu Giấy</p>
          </div>
          <div className="flex justify-between gap-x-6 py-3 border-b border-border-light dark:border-border-dark">
            <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-normal leading-normal">ID</p>
            <p className="text-sm font-medium leading-normal text-right">123456789</p>
          </div>
          <div className="flex justify-between items-center gap-x-6 py-3">
            <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-normal leading-normal">Trạng thái</p>
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">Chờ duyệt</span>
          </div>
        </div>
      </div>
      <div className="sticky bottom-0">
          <BottomNav activeTab="shop" />
      </div>
    </div>
  );
};

export default IShopSuccess;