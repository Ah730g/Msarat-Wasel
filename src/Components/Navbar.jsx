import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';

function Navbar() {
  const [open, setOpen] = useState(false);
  const [clicked, setClicked] = useState('school');
  const { t, i18n } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed z-40 w-full top-0 shadow-xl rounded-2xl bg-white/50 backdrop-blur-xl"
      dir={i18n.language == 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="flex justify-between items-center px-9 xl:px-20 mx-auto h-[100px] relative gap-2">
        <div className="flex items-center gap-1">
          <div className="logo max-w-20 max-h-20">
            <img
              src="Logo2 - Copy.png"
              alt=""
              className="object-cover w-auto h-auto"
            />
          </div>
          {/* <div>
            <p className="xl:text-xl lg:text-lg max-md:hidden font-medium">
              Msarat Wasel
            </p>
            <p className="xl:text-xl lg:text-lg max-md:hidden font-medium">
              مسارات واصل
            </p>
          </div> */}
        </div>
        <div className="flex items-center gap-3 max-lg:gap-2 max-md:hidden justify-between">
          <div className="flex gap-4 max-lg:gap-2 items-center">
            <button
              className={`group px-4 py-2 rounded-lg 
            cursor-pointer hover:opacity-95 text-sm flex gap-3 items-center transition hover:text-[#082f5e] font-semibold
            ${
              clicked == 'school'
                ? 'bg-primary text-white'
                : 'hover:bg-secondary text-[#808ea3]'
            }`}
              onClick={() => setClicked('school')}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className={`size-4 group-hover:text-[#082f5e] ${
                  clicked == 'school' ? 'text-white' : 'text-[#808ea3]'
                }`}
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"
                />
              </svg>
              {t('School')}
            </button>
            <button
              className={`group px-4 py-2 rounded-lg cursor-pointer font-semibold
             hover:opacity-95 text-sm flex items-center gap-3 hover:text-[#082f5e] transition
             ${
               clicked == 'university'
                 ? 'bg-primary text-white'
                 : 'hover:bg-secondary text-[#808ea3]'
             }`}
              onClick={() => setClicked('university')}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className={`size-4 group-hover:text-[#082f5e] transition-none ${
                  clicked == 'university' ? 'text-white' : 'text-[#808ea3]'
                }`}
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"
                />
              </svg>
              <span className="transition-none">{t('Universities')}</span>
            </button>
          </div>
          <a href="#about" className="text-[#051c38cc] hover:text-[#f97415]">
            {t('About')}
          </a>
          <a href="#features" className="text-[#051c38cc] hover:text-[#f97415]">
            {t('Features')}
          </a>
          <a href="#pricing" className="text-[#051c38cc] hover:text-[#f97415]">
            {t('Pricing')}
          </a>
        </div>
        <div className="flex items-center gap-8 max-md:hidden justify-end max-lg:gap-2">
          <button
            className="px-4 py-2 rounded-lg cursor-pointer hover:bg-secondary transition 
          text-sm border border-gray-300 flex gap-2 items-center"
            onClick={() =>
              i18n.language == 'ar'
                ? i18n.changeLanguage('en')
                : i18n.changeLanguage('ar')
            }
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="size-4"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418"
              />
            </svg>
            {t('العربية')}
          </button>
          <button className="px-4 py-2 rounded-md cursor-pointer hover:bg-secondary hover:text-primary transition text-sm">
            {t('Login')}
          </button>
          <button className="px-4 py-2 rounded-md text-white bg-primary cursor-pointer hover:opacity-95 text-sm">
            {t('Subscription')}
          </button>
        </div>
        <button
          className="hidden max-md:block p-3 w-10 h-9 hover:bg-[#e1e7ef] transition 
        rounded-md cursor-pointer relative"
          onClick={() => setOpen((pre) => !pre)}
        >
          <img src="menu.png" alt="" className="w-5" />
        </button>
      </div>
      <div
        className={`pull-menu max-md:block absolute invisible w-full shadow-xl
      left-0 bg-[rgb(249,249,249)] rounded-2xl p-4 transition-all duration-300 ease-in-out overflow-hidden ${
        open
          ? 'max-md:visible top-[100px] opacity-100'
          : 'top-[300px] opacity-0'
      }`}
      >
        <div className="flex gap-4 max-lg:gap-2 items-center justify-center mb-3">
          <button
            className={`group px-4 py-2 rounded-lg 
            cursor-pointer hover:opacity-95 text-sm flex gap-3 items-center transition hover:text-[#082f5e] font-semibold
            ${
              clicked == 'school'
                ? 'bg-primary text-white'
                : 'hover:bg-secondary text-[#808ea3]'
            }`}
            onClick={() => setClicked('school')}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              className={`size-4 group-hover:text-[#082f5e] ${
                clicked == 'school' ? 'text-white' : 'text-[#808ea3]'
              }`}
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"
              />
            </svg>
            {t('School')}
          </button>
          <button
            className={`group px-4 py-2 rounded-lg cursor-pointer font-semibold
             hover:opacity-95 text-sm flex items-center gap-3 hover:text-[#082f5e] transition
             ${
               clicked == 'university'
                 ? 'bg-primary text-white'
                 : 'hover:bg-secondary text-[#808ea3]'
             }`}
            onClick={() => setClicked('university')}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              className={`size-4 group-hover:text-[#082f5e] transition-none ${
                clicked == 'university' ? 'text-white' : 'text-[#808ea3]'
              }`}
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"
              />
            </svg>
            <span className="transition-none">{t('Universities')}</span>
          </button>
        </div>
        <div className="flex flex-col gap-4 mb-4">
          <a href="#about" className="text-[#051c38cc] hover:text-[#f97415]">
            {t('About')}
          </a>
          <a href="#features" className="text-[#051c38cc] hover:text-[#f97415]">
            {t('Features')}
          </a>
          <a href="#pricing" className="text-[#051c38cc] hover:text-[#f97415]">
            {t('Pricing')}
          </a>
        </div>
        <div className="flex flex-col gap-4 border-t border-gray-300">
          <button
            className="px-4 py-2 rounded-lg cursor-pointer hover:bg-secondary transition 
          text-sm border border-gray-300 mt-4 flex gap-3 justify-center"
            onClick={() =>
              i18n.language == 'ar'
                ? i18n.changeLanguage('en')
                : i18n.changeLanguage('ar')
            }
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="size-6"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418"
              />
            </svg>
            {t('العربية')}
          </button>
          <button className="px-4 py-2 rounded-md cursor-pointer hover:bg-secondary hover:text-primary transition text-sm">
            {t('Login')}
          </button>
          <button className="px-4 py-2 rounded-md text-white bg-primary cursor-pointer hover:opacity-95 text-sm">
            {t('Subscription')}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default Navbar;
