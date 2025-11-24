import React from 'react';

function Services() {
  return (
    <div className="py-24 px-5 lg:px-20 bg-[#f7f8f9]">
      <div className="container mx-auto">
        <div className="Title mx-auto text-center mb-10">
          <h1 className="text-5xl font-bold mb-3">Our Services</h1>
          <p className="text-lg md:text-xl text-[#808ea3] max-w-[900px] text-center mx-auto mt-3.5">
            Comprehensive solutions for schools, students, parents, and
            transport providers
          </p>
        </div>
        <div className="boxes grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="box p-7 bg-white shadow-2xl rounded-xl group">
            <div className="icon flex gap-4 items-center w-fit">
              <div className="icon p-3.5 bg-primary rounded-xl w-fit mx-auto group-hover:scale-110 transition">
                {' '}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  class="size-6 text-white"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"
                  />
                </svg>
              </div>
              <span className="font-semibold text-2xl group-hover:text-primary transition">
                For Students
              </span>
            </div>
            <div className="content flex flex-col gap-3 mt-4">
              <div
                className="py-2 px-3 rounded-full bg-[#eceaeb] group hover:bg-primary 
              hover:text-white transition duration-400"
              >
                <p className="text-sm">Choose trip times and days</p>
              </div>
              <div
                className="py-2 px-3 rounded-full bg-[#eceaeb] group hover:bg-primary 
              hover:text-white transition duration-400"
              >
                <p className="text-sm">Boarding and arrival notifications</p>
              </div>
              <div
                className="py-2 px-3 rounded-full bg-[#eceaeb] group hover:bg-primary 
              hover:text-white transition duration-400"
              >
                <p className="text-sm">Request exit or return permits</p>
              </div>
              <div
                className="py-2 px-3 rounded-full bg-[#eceaeb] group hover:bg-primary 
              hover:text-white transition duration-400"
              >
                <p className="text-sm">Register absence</p>
              </div>
              <div
                className="py-2 px-3 rounded-full bg-[#eceaeb] group hover:bg-primary 
              hover:text-white transition duration-400"
              >
                <p className="text-sm">Communicate with supervisor/driver</p>
              </div>
              <div
                className="py-2 px-3 rounded-full bg-[#eceaeb] group hover:bg-primary 
              hover:text-white transition duration-400"
              >
                <p className="text-sm">View previous trip logs</p>
              </div>
              <div
                className="py-2 px-3 rounded-full bg-[#eceaeb] group hover:bg-primary 
              hover:text-white transition duration-400"
              >
                <p className="text-sm">Direct technical support</p>
              </div>
            </div>
          </div>
          <div className="box p-7 bg-white shadow-2xl rounded-xl group">
            <div className="icon flex gap-4 items-center w-fit">
              <div className="icon p-3.5 bg-primary rounded-xl w-fit mx-auto group-hover:scale-110 transition">
                {' '}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  class="size-6 text-white"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"
                  />
                </svg>
              </div>
              <span className="font-semibold text-2xl group-hover:text-primary transition">
                For Students
              </span>
            </div>
            <div className="content flex flex-col gap-3 mt-4">
              <div
                className="py-2 px-3 rounded-full bg-[#eceaeb] group hover:bg-primary 
              hover:text-white transition duration-400"
              >
                <p className="text-sm">Choose trip times and days</p>
              </div>
              <div
                className="py-2 px-3 rounded-full bg-[#eceaeb] group hover:bg-primary 
              hover:text-white transition duration-400"
              >
                <p className="text-sm">Boarding and arrival notifications</p>
              </div>
              <div
                className="py-2 px-3 rounded-full bg-[#eceaeb] group hover:bg-primary 
              hover:text-white transition duration-400"
              >
                <p className="text-sm">Request exit or return permits</p>
              </div>
              <div
                className="py-2 px-3 rounded-full bg-[#eceaeb] group hover:bg-primary 
              hover:text-white transition duration-400"
              >
                <p className="text-sm">Register absence</p>
              </div>
              <div
                className="py-2 px-3 rounded-full bg-[#eceaeb] group hover:bg-primary 
              hover:text-white transition duration-400"
              >
                <p className="text-sm">Communicate with supervisor/driver</p>
              </div>
              <div
                className="py-2 px-3 rounded-full bg-[#eceaeb] group hover:bg-primary 
              hover:text-white transition duration-400"
              >
                <p className="text-sm">View previous trip logs</p>
              </div>
              <div
                className="py-2 px-3 rounded-full bg-[#eceaeb] group hover:bg-primary 
              hover:text-white transition duration-400"
              >
                <p className="text-sm">Direct technical support</p>
              </div>
            </div>
          </div>
          <div className="box p-7 bg-white shadow-2xl rounded-xl group">
            <div className="icon flex gap-4 items-center w-fit">
              <div className="icon p-3.5 bg-primary rounded-xl w-fit mx-auto group-hover:scale-110 transition">
                {' '}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  class="size-6 text-white"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"
                  />
                </svg>
              </div>
              <span className="font-semibold text-2xl group-hover:text-primary transition">
                For Students
              </span>
            </div>
            <div className="content flex flex-col gap-3 mt-4">
              <div
                className="py-2 px-3 rounded-full bg-[#eceaeb] group hover:bg-primary 
              hover:text-white transition duration-400"
              >
                <p className="text-sm">Choose trip times and days</p>
              </div>
              <div
                className="py-2 px-3 rounded-full bg-[#eceaeb] group hover:bg-primary 
              hover:text-white transition duration-400"
              >
                <p className="text-sm">Boarding and arrival notifications</p>
              </div>
              <div
                className="py-2 px-3 rounded-full bg-[#eceaeb] group hover:bg-primary 
              hover:text-white transition duration-400"
              >
                <p className="text-sm">Request exit or return permits</p>
              </div>
              <div
                className="py-2 px-3 rounded-full bg-[#eceaeb] group hover:bg-primary 
              hover:text-white transition duration-400"
              >
                <p className="text-sm">Register absence</p>
              </div>
              <div
                className="py-2 px-3 rounded-full bg-[#eceaeb] group hover:bg-primary 
              hover:text-white transition duration-400"
              >
                <p className="text-sm">Communicate with supervisor/driver</p>
              </div>
              <div
                className="py-2 px-3 rounded-full bg-[#eceaeb] group hover:bg-primary 
              hover:text-white transition duration-400"
              >
                <p className="text-sm">View previous trip logs</p>
              </div>
              <div
                className="py-2 px-3 rounded-full bg-[#eceaeb] group hover:bg-primary 
              hover:text-white transition duration-400"
              >
                <p className="text-sm">Direct technical support</p>
              </div>
            </div>
          </div>
          <div className="box p-7 bg-white shadow-2xl rounded-xl group">
            <div className="icon flex gap-4 items-center w-fit">
              <div className="icon p-3.5 bg-primary rounded-xl w-fit mx-auto group-hover:scale-110 transition">
                {' '}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  class="size-6 text-white"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"
                  />
                </svg>
              </div>
              <span className="font-semibold text-2xl group-hover:text-primary transition">
                For Students
              </span>
            </div>
            <div className="content flex flex-col gap-3 mt-4">
              <div
                className="py-2 px-3 rounded-full bg-[#eceaeb] group hover:bg-primary 
              hover:text-white transition duration-400"
              >
                <p className="text-sm">Choose trip times and days</p>
              </div>
              <div
                className="py-2 px-3 rounded-full bg-[#eceaeb] group hover:bg-primary 
              hover:text-white transition duration-400"
              >
                <p className="text-sm">Boarding and arrival notifications</p>
              </div>
              <div
                className="py-2 px-3 rounded-full bg-[#eceaeb] group hover:bg-primary 
              hover:text-white transition duration-400"
              >
                <p className="text-sm">Request exit or return permits</p>
              </div>
              <div
                className="py-2 px-3 rounded-full bg-[#eceaeb] group hover:bg-primary 
              hover:text-white transition duration-400"
              >
                <p className="text-sm">Register absence</p>
              </div>
              <div
                className="py-2 px-3 rounded-full bg-[#eceaeb] group hover:bg-primary 
              hover:text-white transition duration-400"
              >
                <p className="text-sm">Communicate with supervisor/driver</p>
              </div>
              <div
                className="py-2 px-3 rounded-full bg-[#eceaeb] group hover:bg-primary 
              hover:text-white transition duration-400"
              >
                <p className="text-sm">View previous trip logs</p>
              </div>
              <div
                className="py-2 px-3 rounded-full bg-[#eceaeb] group hover:bg-primary 
              hover:text-white transition duration-400"
              >
                <p className="text-sm">Direct technical support</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Services;
