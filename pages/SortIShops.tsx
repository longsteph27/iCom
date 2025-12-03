import React from 'react';
import { useNavigate } from 'react-router-dom';

const SortIShops: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden text-text-primary-light dark:text-text-primary-dark bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-border-light dark:border-border-dark bg-background-light/80 dark:bg-background-dark/80 px-4 py-3 backdrop-blur-sm">
        <button onClick={() => navigate(-1)} className="flex size-10 shrink-0 items-center justify-center rounded-full text-text-primary-light dark:text-text-primary-dark">
          <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
        </button>
        <h1 className="flex-1 text-center text-lg font-bold leading-tight tracking-[-0.015em]">Sắp xếp iShop Public</h1>
        <div className="size-10 shrink-0"></div>
      </header>
      
      <main className="flex-1 pb-32">
        <p className="px-4 pt-4 pb-3 text-base font-normal leading-normal text-text-secondary-light dark:text-text-secondary-dark">Kéo thả để thay đổi thứ tự hiển thị.</p>
        <div className="space-y-1">
          {/* List Item 1 - Featured */}
          <div className="flex items-center gap-3 bg-primary/10 dark:bg-primary/20 px-4 min-h-[72px] py-2">
            <div className="flex items-center gap-4 flex-1">
              <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-lg size-14" style={{ backgroundImage: 'url("https://picsum.photos/101")' }}></div>
              <div className="flex flex-col justify-center">
                <p className="text-base font-medium leading-normal line-clamp-1">iShop DEF</p>
                <p className="text-sm font-normal leading-normal line-clamp-2 text-primary dark:text-primary/90">Featured</p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button className="flex size-9 items-center justify-center rounded-full text-text-secondary-light dark:text-text-secondary-dark">
                <span className="material-symbols-outlined text-2xl !text-primary fill-1">star</span>
              </button>
              <div className="text-text-secondary-light dark:text-text-secondary-dark flex size-9 items-center justify-center">
                <span className="material-symbols-outlined text-3xl">drag_indicator</span>
              </div>
            </div>
          </div>

          {/* List Item 2 */}
          <div className="flex items-center gap-3 bg-surface-light dark:bg-surface-dark px-4 min-h-[72px] py-2">
            <div className="flex items-center gap-4 flex-1">
              <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-lg size-14" style={{ backgroundImage: 'url("https://picsum.photos/102")' }}></div>
              <div className="flex flex-col justify-center">
                <p className="text-base font-medium leading-normal line-clamp-1">iShop ABC</p>
                <p className="text-sm font-normal leading-normal line-clamp-2 text-text-secondary-light dark:text-text-secondary-dark">Nhà hàng</p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button className="flex size-9 items-center justify-center rounded-full text-text-secondary-light dark:text-text-secondary-dark hover:bg-neutral-100 dark:hover:bg-neutral-800">
                <span className="material-symbols-outlined text-2xl">star</span>
              </button>
              <div className="text-text-secondary-light dark:text-text-secondary-dark flex size-9 items-center justify-center cursor-grab active:cursor-grabbing">
                <span className="material-symbols-outlined text-3xl">drag_indicator</span>
              </div>
            </div>
          </div>

           {/* List Item 3 */}
           <div className="flex items-center gap-3 bg-surface-light dark:bg-surface-dark px-4 min-h-[72px] py-2">
            <div className="flex items-center gap-4 flex-1">
              <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-lg size-14" style={{ backgroundImage: 'url("https://picsum.photos/103")' }}></div>
              <div className="flex flex-col justify-center">
                <p className="text-base font-medium leading-normal line-clamp-1">iShop XYZ</p>
                <p className="text-sm font-normal leading-normal line-clamp-2 text-text-secondary-light dark:text-text-secondary-dark">Thành viên Vàng</p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button className="flex size-9 items-center justify-center rounded-full text-text-secondary-light dark:text-text-secondary-dark hover:bg-neutral-100 dark:hover:bg-neutral-800">
                <span className="material-symbols-outlined text-2xl">star</span>
              </button>
              <div className="text-text-secondary-light dark:text-text-secondary-dark flex size-9 items-center justify-center cursor-grab active:cursor-grabbing">
                <span className="material-symbols-outlined text-3xl">drag_indicator</span>
              </div>
            </div>
          </div>

          {/* List Item 4 - Hidden */}
          <div className="flex items-center gap-3 bg-neutral-100 dark:bg-neutral-900/50 px-4 min-h-[72px] py-2 opacity-60">
            <div className="flex items-center gap-4 flex-1">
              <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-lg size-14" style={{ backgroundImage: 'url("https://picsum.photos/104")' }}></div>
              <div className="flex flex-col justify-center">
                <p className="text-base font-medium leading-normal line-clamp-1 text-text-secondary-light dark:text-text-secondary-dark">iShop 123</p>
                <p className="text-sm font-normal leading-normal line-clamp-2 text-text-secondary-light dark:text-text-secondary-dark">Thời trang</p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button className="flex size-9 items-center justify-center rounded-full text-text-secondary-light dark:text-text-secondary-dark">
                <span className="material-symbols-outlined text-2xl">visibility_off</span>
              </button>
              <div className="text-text-secondary-light dark:text-text-secondary-dark flex size-9 items-center justify-center">
                <span className="material-symbols-outlined text-3xl">drag_indicator</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 z-10 border-t border-border-light dark:border-border-dark bg-background-light/80 dark:bg-background-dark/80 p-4 backdrop-blur-sm">
        <div className="flex w-full items-center gap-3">
          <button onClick={() => navigate(-1)} className="flex-1 rounded-full bg-neutral-200/80 dark:bg-neutral-800/80 px-6 py-3 text-base font-bold text-text-primary-light dark:text-text-primary-dark">Hủy</button>
          <button className="flex-1 rounded-full bg-primary px-6 py-3 text-base font-bold text-white">Lưu Sắp xếp</button>
        </div>
      </footer>
    </div>
  );
};

export default SortIShops;