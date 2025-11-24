import React from 'react';

function Pricing() {
  return (
    <div className="py-24 px-5 lg:px-20 bg-[#f7f8f9]" id="pricing">
      <div className="container mx-auto">
        <div className="Title mx-auto text-center mb-10">
          <h1 className="text-5xl font-bold mb-3">Simple Pricing</h1>
          <p className="text-lg md:text-xl text-[#808ea3] max-w-[900px] text-center mx-auto mt-3.5">
            31 $ per student per academic year - paid only once
          </p>
        </div>
        <div className="box p-5 bg-white mx-auto max-w-[680px] rounded-xl border-t-4 border-t-primary shadow-2xl">
          <div className="header text-center mb-8">
            <div className="bg-primary py-3 px-5 rounded-full text-white w-fit text-xs mx-auto font-semibold mb-5">
              Complete Solution
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-3xl font-semibold">Smart Bus System</h3>
              <div className="text-5xl font-semibold relative w-fit mx-auto">
                31{' '}
                <span className="text-xl text-[#808EA3] absolute bottom-0 -right-5">
                  $
                </span>
              </div>
              <p className="text-[#808EA3] text-lg">
                per student per academic year - paid only once
              </p>
            </div>
          </div>
          <div className="body flex flex-col gap-3 mb-8">
            <div className="flex gap-2 items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className="size-6 text-green-500 font-bold"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m4.5 12.75 6 6 9-13.5"
                />
              </svg>
              <p className="text-sm">Complete student attendance management</p>
            </div>
            <div className="flex gap-2 items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className="size-6 text-green-500 font-bold"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m4.5 12.75 6 6 9-13.5"
                />
              </svg>
              <p className="text-sm">Mobile apps and web platform</p>
            </div>
            <div className="flex gap-2 items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className="size-6 text-green-500 font-bold"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m4.5 12.75 6 6 9-13.5"
                />
              </svg>
              <p className="text-sm">Live tracking for all buses</p>
            </div>
            <div className="flex gap-2 items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className="size-6 text-green-500 font-bold"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m4.5 12.75 6 6 9-13.5"
                />
              </svg>
              <p className="text-sm">Detailed reports and analytics</p>
            </div>
            <div className="flex gap-2 items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className="size-6 text-green-500 font-bold"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m4.5 12.75 6 6 9-13.5"
                />
              </svg>
              <p className="text-sm">24/7 direct technical support</p>
            </div>
            <div className="flex gap-2 items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className="size-6 text-green-500 font-bold"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m4.5 12.75 6 6 9-13.5"
                />
              </svg>
              <p className="text-sm">Live tracking for all buses</p>
            </div>
          </div>
          <div className="fotter">
            <div className="bg-[#eceaeb] p-3 rounded-xl">
              <div className="flex gap-2 items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  class="size-4 text-primary"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                <p className="text-sm font-semibold">
                  10 days grace period - cancel anytime without payment
                </p>
              </div>
              <div className="flex gap-2 items-center mt-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  class="size-4 text-primary"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
                  />
                </svg>

                <p className="text-sm">
                  Registration available to school officials and transportation
                  companies only
                </p>
              </div>
            </div>
            <button className="bg-primary text-white text-lg font-semibold cursor-pointer rounded-xl mt-5 w-full py-3">
              Subscribe Now
            </button>
          </div>
        </div>
        <div className="mt-11 text-center">
          <p className="text-lg text-[#808EA3] text-center">
            If you are a parent or Student , check with school or Transportation
            Company
          </p>
          <span className="border border-gray-400 rounded-full py-2 px-4 text-sm mx-auto mt-5 block w-fit">
            Available worldwide
          </span>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
