import React from 'react';
import { useNavigate } from 'react-router';

const ErrorPage = () => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-1); // Navigate to the previous page
  };

  return (
    <div className="text-center">
      <img
        className="mt-20 w-1/2 mx-auto"
        src="https://i.postimg.cc/ncNbqjZ8/error-404.png"
        alt="404 Page Not Found"
      />
      <p className="mt-20 text-5xl font-bold">Oops, page not found!</p>
      <p className="mt-5 text-base text-[#627382]">
        The page you are looking for is not available.
      </p>
      <button
        className="mt-5 px-6 py-2 border border-gray-300 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:bg-gradient-to-r hover:from-indigo-700 hover:to-purple-700 transition-colors w-full sm:w-auto"
        onClick={handleGoBack}
      >
        Go Back
      </button>
    </div>
  );
};

export default ErrorPage;