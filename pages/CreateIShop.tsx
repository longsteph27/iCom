import React from 'react';
import { useNavigate } from 'react-router-dom';

const CreateIShop: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden">
      <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark px-4">
        <button onClick={() => navigate(-1)} className="flex size-10 items-center justify-center text-text-primary-light dark:text-text-primary-dark">
          <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
        </button>
        <h1 className="flex-1 text-center text-lg font-bold leading-tight tracking-[-0.015em] text-text-primary-light dark:text-text-primary-dark">Tạo iShop mới</h1>
        <div className="w-10"></div>
      </header>

      <main className="flex-1 pb-40">
        <section className="pt-4">
          <h2 className="px-4 pb-2 text-lg font-bold leading-tight tracking-[-0.015em] text-text-primary-light dark:text-text-primary-dark">Thông tin chung</h2>
          <div className="flex flex-col gap-1 px-4 py-3">
            <label className="flex flex-col">
              <p className="pb-2 text-base font-medium leading-normal text-text-primary-light dark:text-text-primary-dark">QRID</p>
              <input className="form-input flex h-14 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border-none bg-neutral-200 dark:bg-neutral-800 p-4 text-base font-normal leading-normal text-text-secondary-light dark:text-text-secondary-dark placeholder:text-text-secondary-light focus:outline-0 focus:ring-0" disabled value="ISHP-1A7D-B3F9-4E2C" />
            </label>
          </div>
          <div className="flex flex-col gap-1 px-4 py-3">
            <label className="flex flex-col">
              <p className="pb-2 text-base font-medium leading-normal text-text-primary-light dark:text-text-primary-dark">Tên iShop *</p>
              <input className="form-input flex h-14 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border-none bg-neutral-100 dark:bg-neutral-800 p-4 text-base font-normal leading-normal text-text-primary-light dark:text-text-primary-dark placeholder:text-text-secondary-light focus:outline-0 focus:ring-2 focus:ring-primary" placeholder="Nhập tên iShop" />
            </label>
          </div>
          <div className="flex flex-col gap-1 px-4 py-3">
            <label className="flex flex-col">
              <p className="pb-2 text-base font-medium leading-normal text-text-primary-light dark:text-text-primary-dark">Địa chỉ</p>
              <input className="form-input flex h-14 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border-none bg-neutral-100 dark:bg-neutral-800 p-4 text-base font-normal leading-normal text-text-primary-light dark:text-text-primary-dark placeholder:text-text-secondary-light focus:outline-0 focus:ring-2 focus:ring-primary" placeholder="Nhập địa chỉ" />
            </label>
          </div>
          <div className="flex flex-col gap-1 px-4 py-3">
            <label className="flex flex-col">
              <p className="pb-2 text-base font-medium leading-normal text-text-primary-light dark:text-text-primary-dark">Số điện thoại</p>
              <input className="form-input flex h-14 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border-none bg-neutral-100 dark:bg-neutral-800 p-4 text-base font-normal leading-normal text-text-primary-light dark:text-text-primary-dark placeholder:text-text-secondary-light focus:outline-0 focus:ring-2 focus:ring-primary" placeholder="Nhập số điện thoại" type="tel" />
            </label>
          </div>
          <div className="flex flex-col gap-1 px-4 py-3">
            <label className="flex flex-col">
              <p className="pb-2 text-base font-medium leading-normal text-text-primary-light dark:text-text-primary-dark">Email</p>
              <input className="form-input flex h-14 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border-none bg-neutral-100 dark:bg-neutral-800 p-4 text-base font-normal leading-normal text-text-primary-light dark:text-text-primary-dark placeholder:text-text-secondary-light focus:outline-0 focus:ring-2 focus:ring-primary" placeholder="Nhập email" type="email" />
            </label>
          </div>
        </section>

        <section className="pt-4">
          <h2 className="px-4 pb-2 text-lg font-bold leading-tight tracking-[-0.015em] text-text-primary-light dark:text-text-primary-dark">Phân loại</h2>
          <div className="flex flex-col gap-1 px-4 py-3">
            <label className="flex flex-col">
              <p className="pb-2 text-base font-medium leading-normal text-text-primary-light dark:text-text-primary-dark">Danh mục *</p>
              <div className="relative w-full">
                <select className="form-select flex h-14 w-full min-w-0 flex-1 appearance-none resize-none overflow-hidden rounded-lg border-none bg-neutral-100 dark:bg-neutral-800 p-4 pr-10 text-base font-normal leading-normal text-text-primary-light dark:text-text-primary-dark placeholder:text-text-secondary-light focus:outline-0 focus:ring-2 focus:ring-primary">
                  <option disabled selected>Chọn danh mục</option>
                  <option>Nhà hàng</option>
                  <option>Quán cà phê</option>
                  <option>Cửa hàng tiện lợi</option>
                </select>
                <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4 text-text-secondary-light dark:text-text-secondary-dark"><span className="material-symbols-outlined">expand_more</span></span>
              </div>
              <p className="pt-2 text-sm text-destructive">Danh mục này không được phép bởi iCom.</p>
            </label>
          </div>
          <div className="flex flex-col gap-1 px-4 py-3">
            <label className="flex flex-col">
              <p className="pb-2 text-base font-medium leading-normal text-text-primary-light dark:text-text-primary-dark">Khu vực *</p>
              <div className="relative w-full">
                <select className="form-select flex h-14 w-full min-w-0 flex-1 appearance-none resize-none overflow-hidden rounded-lg border-none bg-neutral-100 dark:bg-neutral-800 p-4 pr-10 text-base font-normal leading-normal text-text-primary-light dark:text-text-primary-dark placeholder:text-text-secondary-light focus:outline-0 focus:ring-2 focus:ring-primary">
                  <option disabled selected>Chọn khu vực</option>
                  <option>Quận 1, TP. HCM</option>
                  <option>Quận Hoàn Kiếm, Hà Nội</option>
                  <option>Quận Hải Châu, Đà Nẵng</option>
                </select>
                <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4 text-text-secondary-light dark:text-text-secondary-dark"><span className="material-symbols-outlined">expand_more</span></span>
              </div>
            </label>
          </div>
        </section>

        <section className="pt-4">
          <h2 className="px-4 pb-2 text-lg font-bold leading-tight tracking-[-0.015em] text-text-primary-light dark:text-text-primary-dark">Thông tin thành viên</h2>
          <div className="flex flex-col gap-1 px-4 py-3">
            <label className="flex flex-col">
              <p className="pb-2 text-base font-medium leading-normal text-text-primary-light dark:text-text-primary-dark">Hạng thành viên</p>
              <div className="relative w-full">
                <select className="form-select flex h-14 w-full min-w-0 flex-1 appearance-none resize-none overflow-hidden rounded-lg border-none bg-neutral-100 dark:bg-neutral-800 p-4 pr-10 text-base font-normal leading-normal text-text-primary-light dark:text-text-primary-dark placeholder:text-text-secondary-light focus:outline-0 focus:ring-2 focus:ring-primary">
                  <option disabled selected>Chọn hạng thành viên</option>
                  <option>Bạc</option>
                  <option>Vàng</option>
                  <option>Kim Cương</option>
                </select>
                <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4 text-text-secondary-light dark:text-text-secondary-dark"><span className="material-symbols-outlined">expand_more</span></span>
              </div>
            </label>
          </div>
          <div className="flex flex-col gap-1 px-4 py-3">
            <label className="flex flex-col">
              <p className="pb-2 text-base font-medium leading-normal text-text-primary-light dark:text-text-primary-dark">Private Code</p>
              <div className="relative w-full">
                <input className="form-input flex h-14 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border-none bg-neutral-200 dark:bg-neutral-800 p-4 pr-12 text-base font-normal leading-normal text-text-secondary-light dark:text-text-secondary-dark placeholder:text-text-secondary-light focus:outline-0 focus:ring-0" disabled value="zX9yBv7p" />
                <button className="absolute inset-y-0 right-0 flex items-center justify-center px-4 text-primary"><span className="material-symbols-outlined">content_copy</span></button>
              </div>
            </label>
          </div>
        </section>

        <section className="pt-4">
          <h2 className="px-4 pb-2 text-lg font-bold leading-tight tracking-[-0.015em] text-text-primary-light dark:text-text-primary-dark">Người quản lý</h2>
          <div className="flex flex-col gap-1 px-4 py-3">
            <label className="flex flex-col">
              <p className="pb-2 text-base font-medium leading-normal text-text-primary-light dark:text-text-primary-dark">Họ và tên</p>
              <input className="form-input flex h-14 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border-none bg-neutral-100 dark:bg-neutral-800 p-4 text-base font-normal leading-normal text-text-primary-light dark:text-text-primary-dark placeholder:text-text-secondary-light focus:outline-0 focus:ring-2 focus:ring-primary" placeholder="Nhập họ và tên" />
            </label>
          </div>
          <div className="flex flex-col gap-1 px-4 py-3">
            <label className="flex flex-col">
              <p className="pb-2 text-base font-medium leading-normal text-text-primary-light dark:text-text-primary-dark">Số điện thoại</p>
              <input className="form-input flex h-14 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border-none bg-neutral-100 dark:bg-neutral-800 p-4 text-base font-normal leading-normal text-text-primary-light dark:text-text-primary-dark placeholder:text-text-secondary-light focus:outline-0 focus:ring-2 focus:ring-primary" placeholder="Nhập số điện thoại" type="tel" />
            </label>
          </div>
          <div className="flex flex-col gap-1 px-4 py-3">
            <label className="flex flex-col">
              <p className="pb-2 text-base font-medium leading-normal text-text-primary-light dark:text-text-primary-dark">Email</p>
              <input className="form-input flex h-14 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border-none bg-neutral-100 dark:bg-neutral-800 p-4 text-base font-normal leading-normal text-text-primary-light dark:text-text-primary-dark placeholder:text-text-secondary-light focus:outline-0 focus:ring-2 focus:ring-primary" placeholder="Nhập email" type="email" />
            </label>
          </div>
        </section>

        <section className="pt-4">
          <h2 className="px-4 pb-2 text-lg font-bold leading-tight tracking-[-0.015em] text-text-primary-light dark:text-text-primary-dark">Ghi chú</h2>
          <div className="flex flex-col gap-1 px-4 py-3">
            <label className="flex flex-col">
              <textarea className="form-textarea flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border-none bg-neutral-100 dark:bg-neutral-800 p-4 text-base font-normal leading-normal text-text-primary-light dark:text-text-primary-dark placeholder:text-text-secondary-light focus:outline-0 focus:ring-2 focus:ring-primary" placeholder="Nhập ghi chú (không bắt buộc)" rows={4}></textarea>
            </label>
          </div>
        </section>
      </main>
      
      <footer className="fixed bottom-0 left-0 right-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm">
        <div className="flex items-center gap-3 p-4">
            <button onClick={() => navigate(-1)} className="flex h-12 flex-1 items-center justify-center rounded-xl bg-neutral-200 dark:bg-neutral-800 text-base font-bold text-text-primary-light dark:text-text-primary-dark">Hủy</button>
            <button onClick={() => navigate('/create-shop/success')} className="flex h-12 flex-1 items-center justify-center rounded-xl bg-primary text-base font-bold text-white">Tạo iShop</button>
        </div>
      </footer>
    </div>
  );
};

export default CreateIShop;