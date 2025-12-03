import React from 'react';
import { useNavigate } from 'react-router-dom';

const SetupICom: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden bg-background-light dark:bg-background-dark">
      <div className="sticky top-0 z-10 flex items-center bg-background-light/80 dark:bg-background-dark/80 p-4 pb-3 backdrop-blur-sm border-b border-border-light dark:border-border-dark">
        <button onClick={() => navigate(-1)} className="flex size-10 shrink-0 items-center justify-center -ml-2 text-text-primary-light dark:text-text-primary-dark">
          <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
        </button>
        <h2 className="text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center text-text-primary-light dark:text-text-primary-dark">Thiết lập iCom</h2>
        <div className="flex size-10 shrink-0 items-center"></div>
      </div>

      <main className="flex-1 pb-28">
        <div className="px-4">
          <h1 className="tracking-light text-[28px] font-bold leading-tight text-left pb-2 pt-6 text-text-primary-light dark:text-text-primary-dark">Thông tin iCom</h1>
          <div className="space-y-4 rounded-xl bg-surface-light dark:bg-surface-dark p-4 border border-border-light dark:border-border-dark">
            <label className="flex flex-col">
              <p className="text-base font-medium leading-normal pb-2 text-text-primary-light dark:text-text-primary-dark">Tên iCom *</p>
              <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark h-14 p-[15px] text-base font-normal leading-normal text-text-primary-light dark:text-text-primary-dark" placeholder="Nhập tên iCom" />
            </label>
            <label className="flex flex-col">
                <p className="text-base font-medium leading-normal pb-2 text-text-primary-light dark:text-text-primary-dark">Tên đầy đủ iCom</p>
                <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark h-14 p-[15px] text-base font-normal leading-normal text-text-primary-light dark:text-text-primary-dark" placeholder="Nhập tên đầy đủ" />
            </label>
            <label className="flex flex-col">
                <p className="text-base font-medium leading-normal pb-2 text-text-primary-light dark:text-text-primary-dark">Mô tả</p>
                <textarea className="form-textarea flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark min-h-36 p-[15px] text-base font-normal leading-normal text-text-primary-light dark:text-text-primary-dark" placeholder="Nhập mô tả cho iCom của bạn"></textarea>
            </label>
          </div>
        </div>

        <div className="px-4 mt-6">
            <h1 className="tracking-light text-[28px] font-bold leading-tight text-left pb-2 pt-2 text-text-primary-light dark:text-text-primary-dark">Thông tin liên hệ</h1>
            <div className="space-y-4 rounded-xl bg-surface-light dark:bg-surface-dark p-4 border border-border-light dark:border-border-dark">
                {['Địa chỉ', 'Số điện thoại *', 'Email *', 'Website'].map(label => (
                    <label key={label} className="flex flex-col">
                        <p className="text-base font-medium leading-normal pb-2 text-text-primary-light dark:text-text-primary-dark">{label}</p>
                        <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark h-14 p-[15px] text-base font-normal leading-normal text-text-primary-light dark:text-text-primary-dark" placeholder={`Nhập ${label.toLowerCase().replace('*', '').trim()}`} />
                    </label>
                ))}
            </div>
        </div>

        <div className="px-4 mt-6">
            <h1 className="tracking-light text-[28px] font-bold leading-tight text-left pb-2 pt-2 text-text-primary-light dark:text-text-primary-dark">Cấu hình hoạt động</h1>
            <div className="space-y-4 rounded-xl bg-surface-light dark:bg-surface-dark p-4 border border-border-light dark:border-border-dark">
                <label className="flex flex-col">
                    <p className="text-base font-medium leading-normal pb-2 text-text-primary-light dark:text-text-primary-dark">Khu vực hoạt động</p>
                    <div className="relative">
                        <select className="form-select w-full appearance-none cursor-pointer rounded-lg focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark h-14 p-[15px] text-base font-normal leading-normal text-text-primary-light dark:text-text-primary-dark">
                            <option>Việt Nam</option>
                            <option>United States</option>
                        </select>
                        <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-text-secondary-light dark:text-text-secondary-dark">expand_more</span>
                    </div>
                </label>
                <label className="flex flex-col">
                    <p className="text-base font-medium leading-normal pb-2 text-text-primary-light dark:text-text-primary-dark">Ngành được phép</p>
                    <button className="flex items-center justify-between w-full rounded-lg text-left focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark h-14 p-[15px]">
                        <span className="text-base font-normal leading-normal text-text-secondary-light dark:text-text-secondary-dark">Chọn ngành</span>
                        <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark">chevron_right</span>
                    </button>
                </label>
            </div>
        </div>

        <div className="px-4 mt-6">
             <h1 className="tracking-light text-[28px] font-bold leading-tight text-left pb-2 pt-2 text-text-primary-light dark:text-text-primary-dark">Chính sách thành viên</h1>
             <div className="divide-y divide-border-light dark:divide-border-dark rounded-xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark">
                <div className="flex items-center justify-between p-4">
                    <p className="text-base font-medium text-text-primary-light dark:text-text-primary-dark">iShop mới cần duyệt?</p>
                    <label className="relative inline-flex cursor-pointer items-center">
                        <input type="checkbox" className="peer sr-only" defaultChecked />
                        <div className="peer h-7 w-12 rounded-full bg-neutral-200 after:absolute after:top-1 after:left-1 after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-primary peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none dark:bg-neutral-700"></div>
                    </label>
                </div>
                 <div className="flex items-center justify-between p-4">
                    <p className="text-base font-medium text-text-primary-light dark:text-text-primary-dark">Tự động kích hoạt?</p>
                    <label className="relative inline-flex cursor-pointer items-center">
                        <input type="checkbox" className="peer sr-only" />
                        <div className="peer h-7 w-12 rounded-full bg-neutral-200 after:absolute after:top-1 after:left-1 after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-primary peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none dark:bg-neutral-700"></div>
                    </label>
                </div>
                <div className="p-4">
                    <label className="flex flex-col">
                        <p className="text-base font-medium leading-normal pb-2 text-text-primary-light dark:text-text-primary-dark">Giới hạn số lượng iShop</p>
                        <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark h-14 p-[15px] text-base font-normal leading-normal text-text-primary-light dark:text-text-primary-dark" placeholder="Không giới hạn" type="number" />
                    </label>
                </div>
             </div>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm p-4 border-t border-border-light dark:border-border-dark">
        <button onClick={() => navigate('/')} className="flex w-full items-center justify-center rounded-xl bg-primary px-6 py-4 text-center text-base font-bold text-white shadow-sm hover:bg-primary/90 transition-transform active:scale-95">
            Tạo iCom
        </button>
      </div>
    </div>
  );
};

export default SetupICom;