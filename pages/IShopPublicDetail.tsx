import React from 'react';
import { useNavigate } from 'react-router-dom';

const IShopPublicDetail: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden">
      <div className="sticky top-0 z-10 flex items-center bg-background-light/80 dark:bg-background-dark/80 p-4 pb-3 backdrop-blur-sm">
        <button onClick={() => navigate(-1)} className="flex size-10 shrink-0 items-center justify-center rounded-full text-text-primary-light dark:text-text-primary-dark">
          <span className="material-symbols-outlined text-2xl">arrow_back</span>
        </button>
        <h2 className="flex-1 text-center text-lg font-bold leading-tight tracking-[-0.015em] text-text-primary-light dark:text-text-primary-dark pr-10">Thông tin iShop</h2>
        <button className="flex size-10 shrink-0 items-center justify-center rounded-full text-text-primary-light dark:text-text-primary-dark">
          <span className="material-symbols-outlined text-2xl">share</span>
        </button>
      </div>

      <div className="flex flex-col">
        <div className="h-40 w-full bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url("https://picsum.photos/800/400")' }}></div>
        <div className="relative bg-background-light dark:bg-background-dark px-4 pb-4">
          <div className="-mt-12 flex flex-col items-center text-center">
            <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full w-24 h-24 border-4 border-background-light dark:border-background-dark shadow-md" style={{ backgroundImage: 'url("https://picsum.photos/200")' }}></div>
            <div className="mt-4">
              <p className="text-text-primary-light dark:text-text-primary-dark text-[28px] font-bold leading-tight tracking-tight">The Coffee House</p>
              <p className="text-text-secondary-light dark:text-text-secondary-dark text-base font-normal leading-normal mt-1">Nhà cà phê, trà và các món ăn nhẹ</p>
              <a className="mt-3 inline-flex items-center gap-2 rounded-full bg-primary/10 py-1.5 px-3 text-sm font-semibold text-primary" href="#">
                <span className="material-symbols-outlined text-base">storefront</span>
                <span>Xem trang Hội Cafe Sài Gòn</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-2 px-4 pb-2 flex-wrap">
        <div className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary/20 px-3">
          <p className="text-primary text-sm font-medium leading-normal">Nhà hàng</p>
        </div>
        <div className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary/20 px-3">
          <p className="text-primary text-sm font-medium leading-normal">Quận 1</p>
        </div>
      </div>

      <div className="px-4 pt-6 pb-2">
        <h3 className="text-text-primary-light dark:text-text-primary-dark text-xl font-bold leading-tight tracking-[-0.015em]">Giới thiệu</h3>
      </div>
      <div className="px-4 pb-4">
        <p className="text-text-secondary-light dark:text-text-secondary-dark text-base leading-relaxed">The Coffee House là một chuỗi cửa hàng cà phê nổi tiếng tại Việt Nam, mang đến không gian thoải mái và sản phẩm chất lượng cao. Chúng tôi tự hào phục vụ những hạt cà phê hảo hạng cùng các loại trà và bánh ngọt thơm ngon.</p>
      </div>

      <div className="px-4 pt-4 pb-4">
        <div className="flex flex-col gap-2 rounded-xl bg-surface-light dark:bg-surface-dark p-4 border border-border-light dark:border-border-dark">
          <a className="flex items-center gap-4 py-2 group" href="#">
            <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
              <span className="material-symbols-outlined text-xl">location_on</span>
            </div>
            <div className="flex-1">
              <p className="text-text-primary-light dark:text-text-primary-dark text-base font-medium leading-normal">123 Đường Lê Lợi, Phường Bến Nghé, Quận 1, TP. HCM</p>
            </div>
          </a>
          <div className="h-px w-full bg-border-light dark:bg-border-dark ml-14"></div>
          <a className="flex items-center gap-4 py-2 group" href="#">
            <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
              <span className="material-symbols-outlined text-xl">phone</span>
            </div>
            <div className="flex-1">
              <p className="text-text-primary-light dark:text-text-primary-dark text-base font-medium leading-normal">0987 654 321</p>
            </div>
          </a>
          <div className="h-px w-full bg-border-light dark:bg-border-dark ml-14"></div>
          <a className="flex items-center gap-4 py-2 group" href="#">
            <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
              <span className="material-symbols-outlined text-xl">email</span>
            </div>
            <div className="flex-1">
              <p className="text-text-primary-light dark:text-text-primary-dark text-base font-medium leading-normal">support@thecoffeehouse.vn</p>
            </div>
          </a>
          <div className="h-px w-full bg-border-light dark:bg-border-dark ml-14"></div>
          <a className="flex items-center gap-4 py-2 group" href="#">
            <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
              <span className="material-symbols-outlined text-xl">language</span>
            </div>
            <div className="flex-1">
              <p className="text-text-primary-light dark:text-text-primary-dark text-base font-medium leading-normal">thecoffeehouse.com</p>
            </div>
            <span className="material-symbols-outlined text-2xl text-text-secondary-light dark:text-text-secondary-dark">chevron_right</span>
          </a>
        </div>
      </div>

      <div className="flex w-full items-center justify-center gap-3 p-4 pt-2 pb-6">
        <button className="flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-primary/20 text-primary text-base font-bold leading-normal transition-colors hover:bg-primary/30">
          <span className="material-symbols-outlined">call</span>
          <span>Gọi điện</span>
        </button>
        <button className="flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-primary text-white text-base font-bold leading-normal transition-colors hover:bg-primary/90">
          <span className="material-symbols-outlined">directions</span>
          <span>Chỉ đường</span>
        </button>
      </div>
    </div>
  );
};

export default IShopPublicDetail;