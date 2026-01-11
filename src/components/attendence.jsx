import Navbar from "./navbar";
import Footer from "./footer";
import { useState, useEffect } from "react";

function Attendence() {
  const [login, setLogin] = useState(true);
  const [now, setNow] = useState(new Date());

  const logPerson = () => {
    setLogin(!login);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative mt-[64px] mb-[55px]">
      <Navbar />
      <div className="min-h-[100vh] overflow-y-scroll">
        <div className="w-full py-1 px-4 flex justify-between">
          <span className="bg-slate-50 flex text-center items-center rounded-full px-4 py-1 font-semibold">
            {now.toLocaleDateString()}
          </span>
          <button
            onClick={logPerson}
            className="rounded w-28 inline-flex flex-col items-center justify-center p-0.5 overflow-hidden text-sm font-medium text-heading rounded-base group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:outline-none hover:cursor-pointer"
          >
            <span className="transition-all ease-in duration-75 bg-neutral-primary-soft rounded-base group-hover:bg-transparent group-hover:dark:bg-transparent leading-5">
              {now.toLocaleTimeString()}
            </span>
            <span className="p-1 transition-all ease-in duration-75 bg-neutral-primary-soft rounded-base group-hover:bg-transparent group-hover:dark:bg-transparent leading-5">
              {login ? "Logout" : "Login"}
            </span>
          </button>
        </div>
        <div className="p-6">
          <span className="font-semibold">
            {new Date(
              new Date().setDate(new Date().getDate() - 7)
            ).toLocaleDateString()}{" "}
            - {now.toLocaleDateString()}
          </span>
          <hr />
          <div className="p-4">
            <div className="flex justify-between mb-1">
              <span className="text-sm font-medium text-body">09:00 AM</span>
              <span className="text-sm font-medium text-body">05:00 PM</span>
            </div>
            <div className="w-full h-3 bg-[#a684ff] border border-2 border-[#7f22fe] rounded-full h-2">
              <div
                className="bg-[#7f22fe] h-2 rounded-full"
                style={{ width: "45%" }}
              ></div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Attendence;
