import React from 'react';
import { useNavigate } from 'react-router-dom';

const ManageMemberTiers: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-black/10 bg-background-light/80 px-4 backdrop-blur-sm dark:border-white/10 dark:bg-background-dark/80">
        <div onClick={() => navigate(-1)} className="flex size-8 shrink-0 items-center justify-center cursor-pointer">
          <span className="material-symbols-outlined text-text-primary-light dark:text-text-primary-dark">arrow_back_ios_new</span>
        </div>
        <h1 className="flex-1 text-center text-lg font-bold text-text-primary-light dark:text-text-primary-dark">Quản lý Hạng thành viên</h1>
        <div className="w-8 shrink-0"></div>
      </header>

      <main className="flex-1 px-4 py-6">
        <div className="space-y-4">
          <div className="flex flex-col gap-4 rounded-xl bg-surface-light p-4 shadow-sm dark:bg-surface-dark border border-border-light dark:border-border-dark">
            <div className="flex items-start justify-between">
              <div>
                <span className="inline-block rounded-full bg-amber-400/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">GOLD</span>
                <h2 className="mt-1 text-lg font-bold text-text-primary-light dark:text-text-primary-dark">Hội viên Vàng</h2>
              </div>
              <p className="text-base font-semibold text-text-primary-light dark:text-text-primary-dark">150,000đ<span className="text-sm font-normal text-text-secondary-light dark:text-text-secondary-dark"> / tháng</span></p>
            </div>
            <div>
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                Giảm giá 15% tất cả sản phẩm, Miễn phí giao hàng, Quà tặng sinh nhật và các ưu đãi độc quyền khác.
              </p>
            </div>
            <div className="flex items-center justify-end gap-4 border-t border-black/10 pt-3 dark:border-white/10">
              <button className="flex items-center gap-1.5 text-sm font-semibold text-primary">
                <span className="material-symbols-outlined text-base">edit</span>
                Chỉnh sửa
              </button>
              <button className="flex items-center gap-1.5 text-sm font-semibold text-destructive">
                <span className="material-symbols-outlined text-base">delete</span>
                Xóa
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-xl bg-surface-light p-4 shadow-sm dark:bg-surface-dark border border-border-light dark:border-border-dark">
            <div className="flex items-start justify-between">
              <div>
                <span className="inline-block rounded-full bg-slate-400/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">SILVER</span>
                <h2 className="mt-1 text-lg font-bold text-text-primary-light dark:text-text-primary-dark">Hội viên Bạc</h2>
              </div>
              <p className="text-base font-semibold text-text-primary-light dark:text-text-primary-dark">50,000đ<span className="text-sm font-normal text-text-secondary-light dark:text-text-secondary-dark"> / tháng</span></p>
            </div>
            <div>
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                Giảm giá 10% tất cả sản phẩm và Miễn phí giao hàng cho đơn hàng trên 200,000đ.
              </p>
            </div>
            <div className="flex items-center justify-end gap-4 border-t border-black/10 pt-3 dark:border-white/10">
              <button className="flex items-center gap-1.5 text-sm font-semibold text-primary">
                <span className="material-symbols-outlined text-base">edit</span>
                Chỉnh sửa
              </button>
              <button className="flex items-center gap-1.5 text-sm font-semibold text-destructive">
                <span className="material-symbols-outlined text-base">delete</span>
                Xóa
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-xl bg-surface-light p-4 shadow-sm dark:bg-surface-dark border border-border-light dark:border-border-dark">
            <div className="flex items-start justify-between">
              <div>
                <span className="inline-block rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">MEMBER</span>
                <h2 className="mt-1 text-lg font-bold text-text-primary-light dark:text-text-primary-dark">Thành viên Cơ bản</h2>
              </div>
              <p className="text-base font-semibold text-text-primary-light dark:text-text-primary-dark">Miễn phí</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                Tích điểm sau mỗi lần mua sắm và nhận thông tin khuyến mãi sớm nhất.
              </p>
            </div>
            <div className="flex items-center justify-end gap-4 border-t border-black/10 pt-3 dark:border-white/10">
              <button className="flex items-center gap-1.5 text-sm font-semibold text-primary">
                <span className="material-symbols-outlined text-base">edit</span>
                Chỉnh sửa
              </button>
              <button className="flex items-center gap-1.5 text-sm font-semibold text-destructive">
                <span className="material-symbols-outlined text-base">delete</span>
                Xóa
              </button>
            </div>
          </div>
        </div>
      </main>

      <div className="fixed bottom-6 right-6 z-20">
        <button className="flex h-14 w-14 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-primary text-white shadow-lg transition-transform active:scale-95">
          <span className="material-symbols-outlined text-3xl">add</span>
        </button>
      </div>
    </div>
  );
};

export default ManageMemberTiers;