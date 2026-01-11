import "../App.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [isLoginVisible, setisLoginVisible] = useState(true);

  const switchRegister = () => {
    setisLoginVisible(!isLoginVisible);
  };

  const registerUser = () => {
    console.log("Register user");
  };

  return (
    <>
      {isLoginVisible && (
        <div className="flex justify-center align-center">
          <div className="relative py-3 min-w-1/3 sm:max-w-xs sm:mx-auto">
            <div className="min-h-96 px-8 py-6 mt-4 text-left bg-white dark:bg-gray-900  text-white rounded-xl shadow-lg">
              <div className="flex flex-col justify-center items-center h-full select-none">
                <div className="flex flex-col items-center justify-center gap-2 mb-8">
                  <div
                    className="w-8 h-8 bg-gray-700"
                    src="..\..\assets\white-logo.svg"
                  ></div>
                  <p className="m-0 text-[16px] font-semibold dark:text-white">
                    Login to your Account
                  </p>
                  <span className="m-0 text-xs max-w-[90%] text-center text-[#8B8E98]">
                    Get started with our app, just start section and enjoy
                    experience.
                  </span>
                </div>
                <div className="w-full flex flex-col gap-2">
                  <input
                    placeholder="Username"
                    className="border rounded-lg px-3 py-2 mb-5 text-sm w-full outline-none dark:border-gray-500 dark:bg-gray-900"
                  />
                </div>
              </div>
              <div className="w-full flex flex-col gap-2">
                <input
                  placeholder="Password"
                  className="border rounded-lg px-3 py-2 mb-5 text-sm w-full outline-none dark:border-gray-500 dark:bg-gray-900"
                  type="password"
                />
              </div>
              <div>
                <button
                  onClick={() => navigate("/dashboard")}
                  className="py-1 px-8 bg-[#7f22fe] hover:bg-blue-800 focus:ring-offset-blue-200 text-white w-full transition ease-in duration-200 text-center text-base font-semibold shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 rounded-lg cursor-pointer select-none"
                >
                  Login
                </button>
              </div>
              <span className="m-0 text-xs max-w-[90%] text-center text-[#8B8E98]">
                Don&apos;t have an account{" "}
                <button
                  type="button"
                  className="text-[#7f22fe] font-bold underline hover-cursor"
                  onClick={switchRegister}
                >
                  Create one
                </button>
              </span>
            </div>
          </div>
        </div>
      )}
      {!isLoginVisible && (
        <div className="flex justify-center align-center">
          <div className="relative m-0 py-3 min-w-1/3 sm:max-w-sm sm:mx-auto">
            <div className="min-h-96 px-8 py-6 my-4 text-left bg-white dark:bg-gray-900  text-white rounded-xl shadow-lg">
              <div className="flex flex-col justify-center items-center h-full select-none">
                <div className="flex flex-col items-center justify-center gap-2 mb-8">
                  <div
                    className="w-8 h-8 bg-gray-700"
                    src="src\assets\white-logo.svg"
                  ></div>
                  <p className="m-0 text-[16px] font-semibold dark:text-white">
                    Create an Account
                  </p>
                  <span className="m-0 text-xs max-w-[90%] text-center text-[#8B8E98]">
                    Get started with our app, just start section and enjoy
                    experience.
                  </span>
                </div>
                <div className="w-full flex flex-col gap-2">
                  <input
                    placeholder="First Name"
                    className="border rounded-lg px-3 py-2 mb-5 text-sm w-full outline-none dark:border-gray-500 dark:bg-gray-900"
                  />
                </div>
                <div className="w-full flex flex-col gap-2">
                  <input
                    placeholder="Last Name"
                    className="border rounded-lg px-3 py-2 mb-5 text-sm w-full outline-none dark:border-gray-500 dark:bg-gray-900"
                  />
                </div>
                <div className="w-full flex flex-col gap-2">
                  <input
                    placeholder="City"
                    className="border rounded-lg px-3 py-2 mb-5 text-sm w-full outline-none dark:border-gray-500 dark:bg-gray-900"
                  />
                </div>
                <div className="w-full flex flex-col gap-2">
                  <input
                    placeholder="State"
                    className="border rounded-lg px-3 py-2 mb-5 text-sm w-full outline-none dark:border-gray-500 dark:bg-gray-900"
                  />
                </div>
                <div className="w-full flex flex-col gap-2">
                  <input
                    placeholder="Country"
                    className="border rounded-lg px-3 py-2 mb-5 text-sm w-full outline-none dark:border-gray-500 dark:bg-gray-900"
                  />
                </div>
              </div>
              <div className="w-full flex flex-col gap-2">
                <input
                  placeholder="Set Password"
                  className="border rounded-lg px-3 py-2 mb-5 text-sm w-full outline-none dark:border-gray-500 dark:bg-gray-900"
                  type="password"
                />
              </div>
              <div className="w-full flex flex-col gap-2">
                <input
                  placeholder="Confirm Password"
                  className="border rounded-lg px-3 py-2 mb-5 text-sm w-full outline-none dark:border-gray-500 dark:bg-gray-900"
                  type="text"
                />
              </div>
              <div>
                <button
                  onClick={registerUser}
                  className="py-1 px-8 bg-[#7f22fe] hover:bg-blue-800 focus:ring-offset-blue-200 text-white w-full transition ease-in duration-200 text-center text-base font-semibold shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 rounded-lg cursor-pointer select-none"
                >
                  Register
                </button>
              </div>
              <span className="m-0 text-xs max-w-[90%] text-center text-[#8B8E98]">
                Let&apos;s try to{" "}
                <button
                  type="button"
                  className="text-[#7f22fe] font-bold underline hover-cursor"
                  onClick={switchRegister}
                >
                  Login
                </button>
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Login;
