import React from 'react';

export default function PageNotFound() {
  return (
    <section className="page_404 bg-white py-10 font-arvo">
      <div className="container mx-auto">
        <div className="flex justify-center">
          <div className="w-full max-w-screen-sm text-center">
            {/* Background Section */}
            <div
              className="four_zero_four_bg h-[400px] bg-center bg-no-repeat bg-cover"
              style={{
                backgroundImage:
                  "url(https://cdn.dribbble.com/users/285475/screenshots/2083086/dribbble_1.gif)",
              }}
            >
              <h1 className="text-green-600 text-8xl pt-40">404</h1>
            </div>

            <div className="contant_box_404 mt-[-50px]">
              <h3 className="text-4xl font-bold mb-4">Looks like you're lost</h3>
              <p className="text-lg text-gray-600 mb-6">
                The page you are looking for is not available!
              </p>
              <a
                href="/"
                className="link_404 inline-block px-5 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition duration-300"
              >
                Go to Home
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}