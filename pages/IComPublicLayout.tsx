import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

const IComPublicLayout: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative w-full max-w-md mx-auto min-h-screen flex-col group/design-root overflow-x-hidden bg-background-light dark:bg-background-dark">
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10 border-b border-border-light dark:border-border-dark">
        <button onClick={() => navigate(-1)} className="text-primary flex size-10 shrink-0 items-center justify-center">
          <span className="material-symbols-outlined text-3xl">arrow_back_ios_new</span>
        </button>
        <h2 className="text-text-primary-light dark:text-text-primary-dark text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">iCom Name</h2>
        <div className="flex size-10 shrink-0 items-center"></div>
      </div>
      
      <div className="p-4 flex flex-col gap-6 pb-20">
        <div className="flex w-full flex-col gap-4 items-center bg-surface-light dark:bg-surface-dark p-6 rounded-xl shadow-sm border border-border-light dark:border-border-dark">
          <div className="flex gap-4 flex-col items-center">
            <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-24 w-24 border-4 border-white dark:border-gray-800 shadow-md" style={{ backgroundImage: 'url("https://picsum.photos/300")' }}></div>
            <div className="flex flex-col items-center justify-center text-center">
              <p className="text-text-primary-light dark:text-text-primary-dark text-2xl font-bold leading-tight tracking-[-0.015em]">Connecting Local Businesses</p>
              <p className="text-text-secondary-light dark:text-text-secondary-dark text-base font-normal leading-normal mt-2">A brief and engaging introduction about the iCom's mission, values, and the community it serves.</p>
            </div>
          </div>
        </div>

        <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm overflow-hidden border border-border-light dark:border-border-dark">
            {[
                { icon: 'phone', text: '1900-1234' },
                { icon: 'mail', text: 'support@icom.com' },
                { icon: 'language', text: 'www.icom-community.com' }
            ].map((item, index) => (
                 <React.Fragment key={index}>
                    <div className="flex items-center gap-4 px-4 min-h-14 py-3">
                        <div className="text-primary flex items-center justify-center rounded-lg bg-primary/10 shrink-0 size-10">
                            <span className="material-symbols-outlined">{item.icon}</span>
                        </div>
                        <p className="text-text-primary-light dark:text-text-primary-dark text-base font-medium leading-normal flex-1 truncate">{item.text}</p>
                    </div>
                    {index < 2 && <div className="border-t border-border-light dark:border-border-dark mx-4"></div>}
                 </React.Fragment>
            ))}
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <h3 className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-semibold uppercase tracking-wider mb-2">Operating Areas</h3>
            <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 no-scrollbar">
               {['District 1', 'District 3', 'Binh Thanh'].map(tag => (
                   <span key={tag} className="inline-block whitespace-nowrap rounded-full bg-primary/10 text-primary px-3 py-1.5 text-sm font-semibold">{tag}</span>
               ))}
            </div>
          </div>
          <div>
            <h3 className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-semibold uppercase tracking-wider mb-2">Allowed Categories</h3>
            <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 no-scrollbar">
               {['Food & Beverage', 'Retail', 'Services'].map(tag => (
                   <span key={tag} className="inline-block whitespace-nowrap rounded-full bg-primary/10 text-primary px-3 py-1.5 text-sm font-semibold">{tag}</span>
               ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="text-text-primary-light dark:text-text-primary-dark text-xl font-bold">Cửa Hàng Thành Viên</h2>
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-between w-full bg-surface-light dark:bg-surface-dark text-text-primary-light dark:text-text-primary-dark px-4 py-2.5 rounded-lg border border-border-light dark:border-border-dark shadow-sm">
              <span className="text-base">All Categories</span>
              <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark">arrow_drop_down</span>
            </button>
            <button className="flex items-center justify-between w-full bg-surface-light dark:bg-surface-dark text-text-primary-light dark:text-text-primary-dark px-4 py-2.5 rounded-lg border border-border-light dark:border-border-dark shadow-sm">
              <span className="text-base">All Areas</span>
              <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark">arrow_drop_down</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
                { name: 'Gourmet Burger Joint', badge: 'Premium', img: 'https://picsum.photos/400', stars: 4, type: 'F&B', loc: 'District 1' },
                { name: 'Organic Market', badge: 'Partner', img: 'https://picsum.photos/401', stars: 5, type: 'Retail', loc: 'District 3' },
                { name: 'The Coffee Spot', badge: 'Premium', img: 'https://picsum.photos/402', stars: 4, type: 'F&B', loc: 'District 1' },
                { name: 'Fine Dining', badge: 'Partner', img: 'https://picsum.photos/403', stars: 5, type: 'F&B', loc: 'Binh Thanh' }
            ].map((shop, i) => (
                <div key={i} className="flex flex-col bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm overflow-hidden border border-border-light dark:border-border-dark">
                    <div className="relative">
                        <div className="w-full h-24 bg-cover bg-center" style={{ backgroundImage: `url('${shop.img}')` }}></div>
                        <div className={`absolute top-2 right-2 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded-full ${shop.badge === 'Premium' ? 'bg-orange-500/80' : 'bg-gray-500/80'}`}>{shop.badge}</div>
                    </div>
                    <div className="p-3 flex flex-col flex-grow">
                        <h4 className="font-bold text-base text-text-primary-light dark:text-text-primary-dark leading-tight line-clamp-2">{shop.name}</h4>
                        <div className="flex items-center gap-0.5 mt-1 text-orange-400">
                             {[...Array(5)].map((_, si) => (
                                 <span key={si} className={`material-symbols-outlined !text-base ${si < shop.stars ? 'filled' : 'text-gray-300 dark:text-gray-600'}`}>star</span>
                             ))}
                        </div>
                        <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark mt-1">{shop.type} • {shop.loc}</p>
                        <Link to={`/public/shop/${i+1}`} className="mt-3 text-sm font-semibold text-primary text-left w-fit">View details</Link>
                    </div>
                </div>
            ))}
          </div>
          
          <button className="w-full bg-primary text-white font-bold py-3.5 px-4 rounded-lg mt-4 text-base">Xem tất cả cửa hàng</button>
        </div>
      </div>
    </div>
  );
};

export default IComPublicLayout;