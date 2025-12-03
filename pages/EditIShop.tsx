import React from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

const EditIShop: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden">
      <div className="flex items-center justify-between p-4 pb-2 bg-background-light dark:bg-background-dark sticky top-0 z-10">
        <div onClick={() => navigate(-1)} className="flex size-12 shrink-0 items-center cursor-pointer">
          <span className="material-symbols-outlined text-text-primary-light dark:text-text-primary-dark">arrow_back_ios_new</span>
        </div>
        <h1 className="flex-1 text-center text-lg font-bold leading-tight tracking-[-0.015em] text-text-primary-light dark:text-text-primary-dark">Chỉnh sửa iShop</h1>
        <div onClick={() => navigate(-1)} className="flex w-12 items-center justify-end cursor-pointer">
          <p className="shrink-0 text-base font-bold leading-normal tracking-[0.015em] text-primary">Hủy</p>
        </div>
      </div>
      <div className="flex flex-col gap-4 p-4 pt-2 flex-grow pb-32">
        <div className="flex">
          <div className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-green-100 px-4">
            <p className="text-sm font-medium leading-normal text-green-700">Đang hoạt động</p>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div>
            <h2 className="px-0 pb-2 pt-2 text-lg font-bold leading-tight tracking-[-0.015em] text-text-primary-light dark:text-text-primary-dark">Thông tin cơ bản</h2>
            <div className="flex flex-col gap-3 rounded-xl bg-surface-light dark:bg-surface-dark/20 p-4 shadow-sm border border-border-light dark:border-border-dark">
              <label className="flex flex-col">
                <p className="pb-2 text-base font-medium leading-normal text-text-primary-light dark:text-text-primary-dark">QRID</p>
                <div className="flex h-14 w-full items-center rounded-lg bg-neutral-200/60 dark:bg-neutral-800/50 p-4">
                  <p className="text-base font-normal leading-normal text-text-secondary-light dark:text-text-secondary-dark">ISHOP_123456789</p>
                </div>
              </label>
              <label className="flex flex-col">
                <p className="pb-2 text-base font-medium leading-normal text-text-primary-light dark:text-text-primary-dark">Tên iShop</p>
                <input className="form-input flex h-14 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border-none bg-neutral-200 dark:bg-neutral-800 p-4 text-base font-normal leading-normal text-text-primary-light dark:text-text-primary-dark placeholder:text-text-secondary-light focus:border-none focus:outline-0 focus:ring-0" defaultValue="iShop Cầu Giấy" />
              </label>
              <label className="flex flex-col">
                <p className="pb-2 text-base font-medium leading-normal text-text-primary-light dark:text-text-primary-dark">Số điện thoại</p>
                <input className="form-input flex h-14 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border-none bg-neutral-200 dark:bg-neutral-800 p-4 text-base font-normal leading-normal text-text-primary-light dark:text-text-primary-dark placeholder:text-text-secondary-light focus:border-none focus:outline-0 focus:ring-0" defaultValue="0987654321" />
              </label>
              <label className="flex flex-col">
                <p className="pb-2 text-base font-medium leading-normal text-text-primary-light dark:text-text-primary-dark">Email</p>
                <input className="form-input flex h-14 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border-none bg-neutral-200 dark:bg-neutral-800 p-4 text-base font-normal leading-normal text-text-primary-light dark:text-text-primary-dark placeholder:text-text-secondary-light focus:border-none focus:outline-0 focus:ring-0" defaultValue="ishop.cg@email.com" />
              </label>
              <label className="flex flex-col">
                <p className="pb-2 text-base font-medium leading-normal text-text-primary-light dark:text-text-primary-dark">Loại hình</p>
                <div className="relative flex w-full">
                  <select className="form-select flex h-14 w-full min-w-0 flex-1 appearance-none resize-none overflow-hidden rounded-lg border-none bg-neutral-200 dark:bg-neutral-800 p-4 pr-10 text-base font-normal leading-normal text-text-primary-light dark:text-text-primary-dark focus:outline-0 focus:ring-0">
                    <option>Cà phê</option>
                    <option selected>Nhà hàng</option>
                    <option>Thời trang</option>
                  </select>
                  <span className="material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary-light dark:text-text-secondary-dark">expand_more</span>
                </div>
              </label>
            </div>
          </div>
          <div>
            <h2 className="px-0 pb-2 pt-2 text-lg font-bold leading-tight tracking-[-0.015em] text-text-primary-light dark:text-text-primary-dark">Địa chỉ</h2>
            <div className="flex flex-col gap-3 rounded-xl bg-surface-light dark:bg-surface-dark/20 p-4 shadow-sm border border-border-light dark:border-border-dark">
              <label className="flex flex-col">
                <p className="pb-2 text-base font-medium leading-normal text-text-primary-light dark:text-text-primary-dark">Tỉnh/Thành</p>
                <div className="relative flex w-full">
                  <select className="form-select flex h-14 w-full min-w-0 flex-1 appearance-none resize-none overflow-hidden rounded-lg border-none bg-neutral-200 dark:bg-neutral-800 p-4 pr-10 text-base font-normal leading-normal text-text-primary-light dark:text-text-primary-dark focus:outline-0 focus:ring-0">
                    <option>Hồ Chí Minh</option>
                    <option selected>Hà Nội</option>
                    <option>Đà Nẵng</option>
                  </select>
                  <span className="material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary-light dark:text-text-secondary-dark">expand_more</span>
                </div>
              </label>
              <label className="flex flex-col">
                <p className="pb-2 text-base font-medium leading-normal text-text-primary-light dark:text-text-primary-dark">Quận/Huyện</p>
                <div className="relative flex w-full">
                  <select className="form-select flex h-14 w-full min-w-0 flex-1 appearance-none resize-none overflow-hidden rounded-lg border-none bg-neutral-200 dark:bg-neutral-800 p-4 pr-10 text-base font-normal leading-normal text-text-primary-light dark:text-text-primary-dark focus:outline-0 focus:ring-0">
                    <option>Ba Đình</option>
                    <option selected>Cầu Giấy</option>
                    <option>Thanh Xuân</option>
                  </select>
                  <span className="material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary-light dark:text-text-secondary-dark">expand_more</span>
                </div>
              </label>
              <label className="flex flex-col">
                <p className="pb-2 text-base font-medium leading-normal text-text-primary-light dark:text-text-primary-dark">Địa chỉ chi tiết</p>
                <input className="form-input flex h-14 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border-none bg-neutral-200 dark:bg-neutral-800 p-4 text-base font-normal leading-normal text-text-primary-light dark:text-text-primary-dark placeholder:text-text-secondary-light focus:border-none focus:outline-0 focus:ring-0" defaultValue="Số 1 Dịch Vọng Hậu" />
              </label>
            </div>
          </div>
          <div>
            <h2 className="px-0 pb-2 pt-2 text-lg font-bold leading-tight tracking-[-0.015em] text-text-primary-light dark:text-text-primary-dark">Quản lý</h2>
            <div className="flex flex-col gap-3 rounded-xl bg-surface-light dark:bg-surface-dark/20 p-4 shadow-sm border border-border-light dark:border-border-dark">
              <label className="flex flex-col">
                <p className="pb-2 text-base font-medium leading-normal text-text-primary-light dark:text-text-primary-dark">Hạng thành viên</p>
                <div className="relative flex w-full">
                  <select className="form-select flex h-14 w-full min-w-0 flex-1 appearance-none resize-none overflow-hidden rounded-lg border-none bg-neutral-200 dark:bg-neutral-800 p-4 pr-10 text-base font-normal leading-normal text-text-primary-light dark:text-text-primary-dark focus:outline-0 focus:ring-0">
                    <option>Bạc</option>
                    <option selected>Vàng</option>
                    <option>Kim Cương</option>
                  </select>
                  <span className="material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary-light dark:text-text-secondary-dark">expand_more</span>
                </div>
              </label>
              <label className="flex flex-col">
                <p className="pb-2 text-base font-medium leading-normal text-text-primary-light dark:text-text-primary-dark">Tên người quản lý</p>
                <input className="form-input flex h-14 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border-none bg-neutral-200 dark:bg-neutral-800 p-4 text-base font-normal leading-normal text-text-primary-light dark:text-text-primary-dark placeholder:text-text-secondary-light focus:border-none focus:outline-0 focus:ring-0" defaultValue="Nguyễn Văn A" />
              </label>
              <label className="flex flex-col">
                <p className="pb-2 text-base font-medium leading-normal text-text-primary-light dark:text-text-primary-dark">SĐT người quản lý</p>
                <input className="form-input flex h-14 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border-none bg-neutral-200 dark:bg-neutral-800 p-4 text-base font-normal leading-normal text-text-primary-light dark:text-text-primary-dark placeholder:text-text-secondary-light focus:border-none focus:outline-0 focus:ring-0" defaultValue="0912345678" />
              </label>
              <label className="flex flex-col">
                <p className="pb-2 text-base font-medium leading-normal text-text-primary-light dark:text-text-primary-dark">Email người quản lý</p>
                <input className="form-input flex h-14 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border-none bg-neutral-200 dark:bg-neutral-800 p-4 text-base font-normal leading-normal text-text-primary-light dark:text-text-primary-dark placeholder:text-text-secondary-light focus:border-none focus:outline-0 focus:ring-0" defaultValue="nguyenvana@email.com" />
              </label>
            </div>
          </div>
          <div>
            <h2 className="px-0 pb-2 pt-2 text-lg font-bold leading-tight tracking-[-0.015em] text-text-primary-light dark:text-text-primary-dark">Khác</h2>
            <div className="flex flex-col gap-3 rounded-xl bg-surface-light dark:bg-surface-dark/20 p-4 shadow-sm border border-border-light dark:border-border-dark">
              <label className="flex flex-col">
                <p className="pb-2 text-base font-medium leading-normal text-text-primary-light dark:text-text-primary-dark">Ghi chú</p>
                <textarea className="form-textarea flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border-none bg-neutral-200 dark:bg-neutral-800 p-4 text-base font-normal leading-normal text-text-primary-light dark:text-text-primary-dark placeholder:text-text-secondary-light focus:border-none focus:outline-0 focus:ring-0" placeholder="Nhập ghi chú..." rows={4}></textarea>
              </label>
            </div>
          </div>
        </div>
      </div>
      <div className="sticky bottom-0 z-10 mt-auto flex flex-col gap-3 bg-background-light/90 dark:bg-background-dark/90 p-4 pt-2 backdrop-blur-sm border-t border-border-light dark:border-border-dark">
        <button className="flex h-14 w-full items-center justify-center rounded-xl bg-primary px-4">
          <span className="text-base font-bold text-white">Lưu thay đổi</span>
        </button>
        <button className="flex h-14 w-full items-center justify-center rounded-xl bg-red-100/80 dark:bg-red-900/40 px-4">
          <span className="text-base font-bold text-red-600 dark:text-red-400">Vô hiệu hóa iShop</span>
        </button>
      </div>
      <BottomNav activeTab="shop" />
    </div>
  );
};

export default EditIShop;