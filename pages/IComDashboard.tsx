import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

const IComDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<'all' | 'active' | 'pending' | 'disabled'>('all');

  return (
    <div className="relative mx-auto flex h-auto min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-border-light bg-background-light p-4 pb-2 dark:border-border-dark dark:bg-background-dark">
        <div className="flex size-12 shrink-0 items-center justify-start">
          <Link to="/setup" className="material-symbols-outlined text-text-primary-light dark:text-text-primary-dark">arrow_back</Link>
        </div>
        <h1 className="flex-1 text-center text-lg font-bold text-text-primary-light dark:text-text-primary-dark">Thẻ Thiết Lập iCom</h1>
        <div className="flex w-12 items-center justify-end">
          <button className="flex h-12 cursor-pointer items-center justify-center rounded-lg bg-transparent text-text-primary-light dark:text-text-primary-dark">
            <span className="material-symbols-outlined">add_card</span>
          </button>
        </div>
      </header>
      
      <main className="flex-1 pb-24">
        <section className="p-4">
          <div className="flex w-full flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="h-24 w-24 min-w-[6rem] rounded-full bg-cover bg-center bg-no-repeat border-2 border-primary/20" style={{ backgroundImage: 'url("https://picsum.photos/200")' }}></div>
              <div className="flex flex-col justify-center">
                <p className="text-[22px] font-bold tracking-[-0.015em] text-text-primary-light dark:text-text-primary-dark">iCom Name</p>
                <p className="text-base font-normal text-text-secondary-light dark:text-text-secondary-dark">ID: 123456789</p>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 pb-2">
          <Link to="/public" className="flex h-10 w-full items-center justify-center gap-x-2 rounded-lg bg-primary/10 px-4 text-sm font-semibold text-primary transition-colors hover:bg-primary/20">
            <span className="material-symbols-outlined !text-[20px]">visibility</span>
            <span>Xem trang Public</span>
          </Link>
        </section>

        <section className="px-4 pb-2">
          <div className="flex flex-wrap gap-2">
            {['Ho Chi Minh City', 'Hanoi', 'Electronics', 'Fashion'].map((tag, i) => (
              <div key={i} className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-primary/10 px-3">
                <span className="material-symbols-outlined !text-[16px] text-primary">{i < 2 ? 'location_on' : 'category'}</span>
                <p className="text-sm font-medium text-primary">{tag}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="px-4 py-3">
          <label className="flex h-12 w-full flex-col">
            <div className="flex h-full w-full flex-1 items-stretch rounded-lg">
              <div className="flex items-center justify-center rounded-l-lg border-none bg-neutral-200 pl-4 dark:bg-neutral-800">
                <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark">search</span>
              </div>
              <input className="form-input h-full w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-lg border-none bg-neutral-200 px-2 text-base font-normal text-text-primary-light placeholder:text-text-secondary-light focus:outline-none focus:ring-0 dark:bg-neutral-800 dark:text-text-primary-dark dark:placeholder:text-text-secondary-dark" placeholder="Tìm kiếm iShop..." />
            </div>
          </label>
        </section>

        <section className="flex gap-3 overflow-x-auto p-4 pt-1 no-scrollbar">
          {[
            { id: 'all', label: 'Tất cả' },
            { id: 'active', label: 'Đang hoạt động' },
            { id: 'pending', label: 'Chờ duyệt' },
            { id: 'disabled', label: 'Bị vô hiệu' }
          ].map((tab) => (
            <div 
              key={tab.id}
              onClick={() => setActiveFilter(tab.id as any)}
              className={`flex h-10 shrink-0 cursor-pointer items-center justify-center gap-x-2 rounded-lg px-4 transition-colors ${activeFilter === tab.id ? 'bg-primary text-white' : 'bg-neutral-200 text-text-primary-light dark:bg-neutral-800 dark:text-text-primary-dark'}`}
            >
              <p className="text-sm font-medium">{tab.label}</p>
            </div>
          ))}
        </section>

        <section className="flex flex-col gap-4 px-4">
          {/* Active Item */}
          {(activeFilter === 'all' || activeFilter === 'active') && (
            <div onClick={() => navigate('/shop/1')} className="flex flex-col gap-4 rounded-xl border border-border-light bg-surface-light p-4 shadow-sm dark:border-border-dark dark:bg-surface-dark cursor-pointer hover:border-primary/50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 shrink-0 rounded-lg bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url("https://picsum.photos/201")' }}></div>
                <div className="flex-1">
                  <p className="font-bold text-text-primary-light dark:text-text-primary-dark">iShop The Coffee House</p>
                  <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">ID: 987654321</p>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="inline-block rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-800 dark:bg-green-900/40 dark:text-green-200">Đang hoạt động</span>
                    <span className="inline-block rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-semibold text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-200">Hạng Vàng</span>
                  </div>
                </div>
                <button className="flex h-10 w-10 items-center justify-center rounded-full text-text-secondary-light hover:bg-neutral-100 dark:text-text-secondary-dark dark:hover:bg-neutral-800">
                  <span className="material-symbols-outlined">more_vert</span>
                </button>
              </div>
            </div>
          )}

          {/* Pending Item */}
          {(activeFilter === 'all' || activeFilter === 'pending') && (
            <div className="flex flex-col gap-4 rounded-xl border border-border-light bg-surface-light p-4 shadow-sm dark:border-border-dark dark:bg-surface-dark">
              <div onClick={() => navigate('/shop/2')} className="flex items-center gap-4 cursor-pointer">
                <div className="h-14 w-14 shrink-0 rounded-lg bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url("https://picsum.photos/202")' }}></div>
                <div className="flex-1">
                  <p className="font-bold text-text-primary-light dark:text-text-primary-dark">iShop The Vintage Store</p>
                  <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">ID: 112233445</p>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="inline-block rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-semibold text-orange-800 dark:bg-orange-900/40 dark:text-orange-200">Chờ duyệt</span>
                    <span className="inline-block rounded-full bg-neutral-200 px-2.5 py-0.5 text-xs font-semibold text-text-secondary-light dark:bg-neutral-800 dark:text-text-secondary-dark">Hạng Bạc</span>
                  </div>
                </div>
                <button className="flex h-10 w-10 items-center justify-center rounded-full text-text-secondary-light hover:bg-neutral-100 dark:text-text-secondary-dark dark:hover:bg-neutral-800">
                  <span className="material-symbols-outlined">more_vert</span>
                </button>
              </div>
              <div className="flex gap-3 pt-2 border-t border-border-light dark:border-border-dark">
                <button className="flex-1 rounded-lg bg-red-500/10 py-2 text-sm font-semibold text-red-600 dark:bg-red-500/20 dark:text-red-400">Từ chối</button>
                <button className="flex-1 rounded-lg bg-green-500/10 py-2 text-sm font-semibold text-green-600 dark:bg-green-500/20 dark:text-green-400">Phê duyệt</button>
              </div>
            </div>
          )}

          {/* Disabled Item */}
          {(activeFilter === 'all' || activeFilter === 'disabled') && (
            <div onClick={() => navigate('/shop/3')} className="flex flex-col gap-4 rounded-xl border border-border-light bg-surface-light p-4 shadow-sm opacity-60 dark:border-border-dark dark:bg-surface-dark cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 shrink-0 rounded-lg bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url("https://picsum.photos/203")' }}></div>
                <div className="flex-1">
                  <p className="font-bold text-text-primary-light dark:text-text-primary-dark">iShop Healthy Eats</p>
                  <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">ID: 556677889</p>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="inline-block rounded-full bg-neutral-200 px-2.5 py-0.5 text-xs font-semibold text-text-secondary-light dark:bg-neutral-700 dark:text-text-primary-dark">Đã vô hiệu</span>
                    <span className="inline-block rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-semibold text-text-secondary-light dark:bg-neutral-800 dark:text-text-secondary-dark">Hạng Đồng</span>
                  </div>
                </div>
                <button className="flex h-10 w-10 items-center justify-center rounded-full text-text-secondary-light hover:bg-neutral-100 dark:text-text-secondary-dark dark:hover:bg-neutral-800">
                  <span className="material-symbols-outlined">more_vert</span>
                </button>
              </div>
            </div>
          )}
        </section>
      </main>

      <div className="fixed bottom-24 right-6 z-20">
        <button onClick={() => navigate('/create-shop')} className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-transform hover:scale-105 active:scale-95">
          <span className="material-symbols-outlined !text-[28px]">add</span>
        </button>
      </div>

      <BottomNav activeTab="shop" />
    </div>
  );
};

export default IComDashboard;