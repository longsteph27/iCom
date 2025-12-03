import React from 'react';
import { useNavigate } from 'react-router-dom';

const ManageAreasCategories: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-border-light bg-surface-light/80 px-4 backdrop-blur-sm dark:border-border-dark dark:bg-surface-dark/80">
        <button onClick={() => navigate(-1)} className="flex size-10 items-center justify-center text-text-primary-light dark:text-text-primary-dark">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h1 className="flex-1 text-center text-lg font-bold text-text-primary-light dark:text-text-primary-dark">Quản lý Khu vực & Ngành nghề</h1>
        <div className="size-10"></div>
      </header>

      <main className="flex-1 p-4 pb-24">
        <div className="space-y-6">
          <section className="rounded-xl border border-border-light bg-surface-light p-4 shadow-sm dark:border-border-dark dark:bg-surface-dark">
            <h2 className="text-lg font-bold text-text-primary-light dark:text-text-primary-dark">Khu vực hoạt động</h2>
            <div className="mt-4 space-y-3">
              {['TP. Hồ Chí Minh', 'Hà Nội', 'Đà Nẵng'].map((area) => (
                <div key={area} className="flex items-center gap-4 rounded-lg bg-background-light p-3 dark:bg-background-dark">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <span className="material-symbols-outlined">map</span>
                  </div>
                  <p className="flex-1 truncate text-base text-text-primary-light dark:text-text-primary-dark">{area}</p>
                  <button className="flex size-8 shrink-0 items-center justify-center rounded-full text-text-secondary-light hover:bg-gray-200 dark:text-text-secondary-dark dark:hover:bg-gray-700">
                    <span className="material-symbols-outlined text-xl">more_vert</span>
                  </button>
                </div>
              ))}
            </div>
            <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-primary/10 py-3 text-base font-semibold text-primary transition-colors hover:bg-primary/20">
              <span className="material-symbols-outlined">add_circle</span>
              <span>Thêm khu vực</span>
            </button>
          </section>

          <section className="rounded-xl border border-border-light bg-surface-light p-4 shadow-sm dark:border-border-dark dark:bg-surface-dark">
            <h2 className="text-lg font-bold text-text-primary-light dark:text-text-primary-dark">Ngành được phép</h2>
            <p className="mt-1 text-sm text-text-secondary-light dark:text-text-secondary-dark">Chọn các ngành nghề được phép hoạt động.</p>
            <div className="mt-4 space-y-4">
              {[
                { icon: 'local_cafe', label: 'CAFE', checked: true },
                { icon: 'restaurant', label: 'RESTAURANT', checked: true },
                { icon: 'bakery_dining', label: 'BAKERY', checked: false },
                { icon: 'spa', label: 'SPA', checked: true },
                { icon: 'checkroom', label: 'FASHION', checked: false }
              ].map((item, i) => (
                <label key={i} className="flex cursor-pointer items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-background-light text-text-secondary-light dark:bg-background-dark dark:text-text-secondary-dark">
                      <span className="material-symbols-outlined">{item.icon}</span>
                    </div>
                    <span className="text-base text-text-primary-light dark:text-text-primary-dark">{item.label}</span>
                  </div>
                  <input defaultChecked={item.checked} className="h-6 w-6 shrink-0 cursor-pointer rounded-md border-gray-300 text-primary focus:ring-primary focus:ring-offset-0 dark:border-gray-600 dark:bg-gray-700 dark:checked:bg-primary" type="checkbox" />
                </label>
              ))}
            </div>
          </section>
        </div>
      </main>

      <footer className="sticky bottom-0 z-10 grid grid-cols-2 gap-4 border-t border-border-light bg-surface-light p-4 dark:border-border-dark dark:bg-surface-dark">
        <button onClick={() => navigate(-1)} className="rounded-lg bg-background-light py-3.5 text-base font-bold text-text-primary-light transition-colors hover:bg-gray-200 dark:bg-background-dark dark:text-text-primary-dark dark:hover:bg-gray-700">Hủy</button>
        <button className="rounded-lg bg-primary py-3.5 text-base font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-50">Lưu Thay Đổi</button>
      </footer>
    </div>
  );
};

export default ManageAreasCategories;