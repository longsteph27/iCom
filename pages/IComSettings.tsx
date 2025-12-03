import React from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

const IComSettings: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden pb-32">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-border-light dark:border-border-dark bg-background-light/80 dark:bg-background-dark/80 p-4 pb-3 backdrop-blur-sm">
        <div onClick={() => navigate(-1)} className="flex size-10 shrink-0 items-center justify-center text-text-primary-light dark:text-text-primary-dark cursor-pointer">
          <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
        </div>
        <h1 className="flex-1 text-center text-lg font-bold leading-tight tracking-[-0.015em] text-text-primary-light dark:text-text-primary-dark">Cài đặt iCom</h1>
        <div className="size-10 shrink-0"></div>
      </header>
      <main className="flex flex-col gap-4 p-4">
        <details className="flex flex-col rounded-lg bg-surface-light dark:bg-surface-dark shadow-sm border border-border-light dark:border-border-dark" open>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4">
            <p className="text-base font-semibold text-text-primary-light dark:text-text-primary-dark">Thông Tin Cơ Bản</p>
            <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark transition-transform group-open:rotate-180">expand_more</span>
          </summary>
          <div className="flex flex-col gap-4 px-4 pb-4">
            <label className="flex flex-col">
              <p className="pb-2 text-sm font-medium text-text-primary-light dark:text-text-primary-dark">Tên iCom</p>
              <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-border-light bg-background-light p-3 text-base font-normal leading-normal text-text-primary-light placeholder:text-text-secondary-light focus:border-primary focus:outline-0 focus:ring-0 dark:border-border-dark dark:bg-background-dark dark:text-text-primary-dark dark:placeholder:text-text-secondary-dark dark:focus:border-primary" placeholder="Nhập tên iCom" />
            </label>
            <label className="flex flex-col">
              <p className="pb-2 text-sm font-medium text-text-primary-light dark:text-text-primary-dark">Tên đầy đủ</p>
              <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-border-light bg-background-light p-3 text-base font-normal leading-normal text-text-primary-light placeholder:text-text-secondary-light focus:border-primary focus:outline-0 focus:ring-0 dark:border-border-dark dark:bg-background-dark dark:text-text-primary-dark dark:placeholder:text-text-secondary-dark dark:focus:border-primary" placeholder="Nhập tên đầy đủ" />
            </label>
            <label className="flex flex-col">
              <p className="pb-2 text-sm font-medium text-text-primary-light dark:text-text-primary-dark">Mô tả</p>
              <textarea className="form-textarea flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-border-light bg-background-light p-3 text-base font-normal leading-normal text-text-primary-light placeholder:text-text-secondary-light focus:border-primary focus:outline-0 focus:ring-0 dark:border-border-dark dark:bg-background-dark dark:text-text-primary-dark dark:placeholder:text-text-secondary-dark dark:focus:border-primary" placeholder="Nhập mô tả" rows={4}></textarea>
            </label>
          </div>
        </details>
        
        <details className="flex flex-col rounded-lg bg-surface-light dark:bg-surface-dark shadow-sm border border-border-light dark:border-border-dark">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4">
            <p className="text-base font-semibold text-text-primary-light dark:text-text-primary-dark">Liên Hệ</p>
            <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark transition-transform group-open:rotate-180">expand_more</span>
          </summary>
          <div className="flex flex-col gap-4 px-4 pb-4">
             {['Địa chỉ', 'Số điện thoại', 'Email', 'Website'].map(label => (
                <label key={label} className="flex flex-col">
                  <p className="pb-2 text-sm font-medium text-text-primary-light dark:text-text-primary-dark">{label}</p>
                  <input className="form-input flex w-full rounded-lg border border-border-light bg-background-light p-3 text-base text-text-primary-light placeholder:text-text-secondary-light focus:border-primary focus:outline-0 focus:ring-0 dark:border-border-dark dark:bg-background-dark dark:text-text-primary-dark dark:placeholder:text-text-secondary-dark" placeholder={`Nhập ${label.toLowerCase()}`} />
                </label>
             ))}
          </div>
        </details>

        <details className="flex flex-col rounded-lg bg-surface-light dark:bg-surface-dark shadow-sm border border-border-light dark:border-border-dark">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4">
            <p className="text-base font-semibold text-text-primary-light dark:text-text-primary-dark">Branding & Header</p>
            <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark transition-transform group-open:rotate-180">expand_more</span>
          </summary>
          <div className="flex flex-col gap-4 px-4 pb-4">
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-center gap-2">
                <p className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark">Logo</p>
                <button className="flex size-20 items-center justify-center rounded-full border-2 border-dashed border-border-light bg-background-light dark:border-border-dark dark:bg-background-dark">
                  <span className="material-symbols-outlined text-3xl text-text-secondary-light dark:text-text-secondary-dark">add_photo_alternate</span>
                </button>
              </div>
              <div className="flex flex-1 flex-col gap-2">
                <p className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark">Banner</p>
                <button className="flex h-20 w-full items-center justify-center rounded-lg border-2 border-dashed border-border-light bg-background-light dark:border-border-dark dark:bg-background-dark">
                  <span className="material-symbols-outlined text-3xl text-text-secondary-light dark:text-text-secondary-dark">add_photo_alternate</span>
                </button>
              </div>
            </div>
          </div>
        </details>

        <details className="flex flex-col rounded-lg bg-surface-light dark:bg-surface-dark shadow-sm border border-border-light dark:border-border-dark">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4">
                <p className="text-base font-semibold text-text-primary-light dark:text-text-primary-dark">Hiển thị Public</p>
                <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark transition-transform group-open:rotate-180">expand_more</span>
            </summary>
            <div className="px-4 pb-4">
                <button onClick={() => navigate('/settings/sort')} className="flex w-full items-center justify-between rounded-lg bg-background-light p-3 text-left dark:bg-background-dark">
                <span className="text-base text-text-primary-light dark:text-text-primary-dark">Sắp xếp iShop Public</span>
                <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark">chevron_right</span>
                </button>
            </div>
        </details>
        
        <details className="flex flex-col rounded-lg bg-surface-light dark:bg-surface-dark shadow-sm border border-border-light dark:border-border-dark">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4">
                <p className="text-base font-semibold text-text-primary-light dark:text-text-primary-dark">Khu Vực & Ngành Nghề</p>
                <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark transition-transform group-open:rotate-180">expand_more</span>
            </summary>
            <div className="flex flex-col gap-2 px-4 pb-4">
                <button onClick={() => navigate('/settings/areas')} className="flex w-full items-center justify-between rounded-lg bg-background-light p-3 text-left dark:bg-background-dark">
                    <span className="text-base text-text-primary-light dark:text-text-primary-dark">Khu vực hoạt động & Ngành nghề</span>
                    <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark">chevron_right</span>
                </button>
            </div>
        </details>

        <details className="flex flex-col rounded-lg bg-surface-light dark:bg-surface-dark shadow-sm border border-border-light dark:border-border-dark">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4">
                <p className="text-base font-semibold text-text-primary-light dark:text-text-primary-dark">Xếp Hạng Thành Viên</p>
                <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark transition-transform group-open:rotate-180">expand_more</span>
            </summary>
            <div className="px-4 pb-4">
                <button onClick={() => navigate('/settings/tiers')} className="flex w-full items-center justify-between rounded-lg bg-background-light p-3 text-left dark:bg-background-dark">
                    <span className="text-base text-text-primary-light dark:text-text-primary-dark">Quản lý Xếp Hạng</span>
                    <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark">chevron_right</span>
                </button>
            </div>
        </details>
      </main>
      
      <div className="fixed bottom-0 left-0 right-0 z-20">
         <div className="border-t border-border-light bg-background-light/80 p-4 backdrop-blur-sm dark:border-border-dark dark:bg-background-dark/80">
            <div className="flex items-center gap-4">
                <button className="flex-1 rounded-lg bg-primary/20 px-4 py-3.5 text-base font-bold text-primary dark:bg-primary/30 dark:text-primary">Hủy</button>
                <button className="flex-1 rounded-lg bg-primary px-4 py-3.5 text-base font-bold text-white">Lưu Thay Đổi</button>
            </div>
        </div>
        <BottomNav activeTab="settings" />
      </div>
    </div>
  );
};

export default IComSettings;