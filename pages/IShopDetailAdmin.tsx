import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

const IShopDetailAdmin: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen w-full flex-col group/design-root overflow-x-hidden bg-background-light dark:bg-background-dark">
      <div className="sticky top-0 z-10 flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between border-b border-border-light dark:border-border-dark">
        <div onClick={() => navigate(-1)} className="flex size-10 shrink-0 items-center justify-center text-text-primary-light dark:text-text-primary-dark cursor-pointer">
          <span className="material-symbols-outlined">arrow_back</span>
        </div>
        <h2 className="text-text-primary-light dark:text-text-primary-dark text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">Chi Tiết iShop</h2>
        <div className="flex size-10 shrink-0 items-center justify-center">
            <Link to="/shop/1/edit">
                <span className="material-symbols-outlined text-primary">edit</span>
            </Link>
        </div>
      </div>
      <main className="flex-1 pb-44">
        <div className="px-4 pt-6 pb-2">
          <h1 className="text-text-primary-light dark:text-text-primary-dark tracking-light text-[32px] font-bold leading-tight text-left">iShop FPT Cầu Giấy</h1>
          <div className="flex gap-2 pt-3 flex-wrap">
            <div className="flex h-7 shrink-0 items-center justify-center gap-x-2 rounded-full bg-orange-100 dark:bg-orange-900/40 px-3">
              <p className="text-orange-600 dark:text-orange-400 text-sm font-medium leading-normal">Chờ duyệt</p>
            </div>
          </div>
        </div>
        <div className="px-4">
          <h2 className="text-text-primary-light dark:text-text-primary-dark text-xl font-bold leading-tight tracking-[-0.015em] pb-3 pt-5">Thông tin chung</h2>
          <div className="bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl shadow-sm p-4">
            <div className="flex justify-between gap-x-6 py-2.5">
              <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-normal leading-normal">ID</p>
              <p className="text-text-primary-light dark:text-text-primary-dark text-sm font-medium leading-normal text-right">IS12345678</p>
            </div>
            <div className="flex justify-between gap-x-6 py-2.5">
              <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-normal leading-normal">Danh mục</p>
              <p className="text-text-primary-light dark:text-text-primary-dark text-sm font-medium leading-normal text-right">Cửa hàng điện tử</p>
            </div>
            <div className="flex justify-between gap-x-6 py-2.5">
              <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-normal leading-normal">Khu vực</p>
              <p className="text-text-primary-light dark:text-text-primary-dark text-sm font-medium leading-normal text-right">Hà Nội, Cầu Giấy</p>
            </div>
            <div className="flex justify-between gap-x-6 py-2.5">
              <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-normal leading-normal">Hạng thành viên</p>
              <p className="text-text-primary-light dark:text-text-primary-dark text-sm font-medium leading-normal text-right">Bạc</p>
            </div>
            <div className="flex justify-between gap-x-6 py-2.5">
              <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-normal leading-normal">Ngày tham gia</p>
              <p className="text-text-primary-light dark:text-text-primary-dark text-sm font-medium leading-normal text-right">25/05/2024</p>
            </div>
            <div className="flex justify-between gap-x-6 py-2.5 items-center">
              <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-normal leading-normal">Trạng thái</p>
              <div className="flex items-center gap-2">
                <span className="inline-block h-2 w-2 rounded-full bg-green-500"></span>
                <p className="text-green-600 dark:text-green-400 text-sm font-medium leading-normal text-right">Đang hoạt động</p>
              </div>
            </div>
          </div>
        </div>
        <div className="px-4">
          <h2 className="text-text-primary-light dark:text-text-primary-dark text-xl font-bold leading-tight tracking-[-0.015em] pb-3 pt-5">Thông tin quản lý</h2>
          <div className="bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl shadow-sm p-4">
            <div className="flex justify-between gap-x-6 py-2.5">
              <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-normal leading-normal">Họ và tên</p>
              <p className="text-text-primary-light dark:text-text-primary-dark text-sm font-medium leading-normal text-right">Nguyễn Văn A</p>
            </div>
            <div className="flex justify-between gap-x-6 py-2.5 items-center">
              <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-normal leading-normal">Số điện thoại</p>
              <div className="flex items-center gap-2">
                <p className="text-text-primary-light dark:text-text-primary-dark text-sm font-medium leading-normal text-right">0987654321</p>
                <span className="material-symbols-outlined text-primary text-lg cursor-pointer">call</span>
              </div>
            </div>
            <div className="flex justify-between gap-x-6 py-2.5 items-center">
              <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-normal leading-normal">Email</p>
              <div className="flex items-center gap-2">
                <p className="text-text-primary-light dark:text-text-primary-dark text-sm font-medium leading-normal text-right">nguyenvana@fpt.com</p>
                <span className="material-symbols-outlined text-primary text-lg cursor-pointer">email</span>
              </div>
            </div>
            <div className="flex flex-col gap-y-2 py-2.5">
              <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-normal leading-normal">Ghi chú</p>
              <p className="text-text-primary-light dark:text-text-primary-dark text-sm font-normal leading-normal text-left pt-1">Đây là một ghi chú ví dụ về iShop này để quản trị viên có thể xem.</p>
            </div>
          </div>
        </div>
        <div className="px-4">
          <h2 className="text-text-primary-light dark:text-text-primary-dark text-xl font-bold leading-tight tracking-[-0.015em] pb-3 pt-5">Danh sách iCard (3)</h2>
          <div className="space-y-3">
            {[
                { name: 'Trần Thị B', role: 'Nhân viên bán hàng', status: 'Hoạt động', color: 'green' },
                { name: 'Lê Văn C', role: 'Quản lý kho', status: 'Hoạt động', color: 'green' },
                { name: 'Phạm Thị D', role: 'Thu ngân', status: 'Vô hiệu hóa', color: 'red' }
            ].map((card, i) => (
                <div key={i} className="bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl shadow-sm p-4 flex justify-between items-center">
                    <div>
                        <p className="text-text-primary-light dark:text-text-primary-dark text-base font-semibold leading-normal">{card.name}</p>
                        <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-normal leading-normal">{card.role}</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className={`inline-block h-2 w-2 rounded-full bg-${card.color}-500`}></span>
                        <p className={`text-${card.color}-600 dark:text-${card.color}-400 text-sm font-medium leading-normal`}>{card.status}</p>
                    </div>
                </div>
            ))}
          </div>
        </div>
      </main>
      <div className="fixed bottom-0 left-0 right-0 z-20">
        <div className="bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm p-4 border-t border-border-light dark:border-border-dark">
          <div className="flex gap-4">
            <button className="flex-1 h-12 rounded-xl bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 font-bold text-base flex items-center justify-center">Từ chối</button>
            <button className="flex-1 h-12 rounded-xl bg-primary text-white font-bold text-base flex items-center justify-center">Duyệt</button>
          </div>
        </div>
        <BottomNav activeTab="shop" />
      </div>
    </div>
  );
};

export default IShopDetailAdmin;