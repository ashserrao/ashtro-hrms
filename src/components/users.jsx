import Navbar from "./navbar";
import Footer from "./footer";
import { useNavigate } from "react-router-dom";

function Users() {
  const usersData = [
    {
      id: "AS-30609",
      fullName: "Ashtro Dev",
      firstName: "Ashtro",
      lastName: "Dev",
      email: "ashtrod@ashtro.dev",
      password: "AS-1999-090899",
      country: "United States",
      city: "Seattle",
      state: "Washington",
      role: "Superadmin",
    },
    {
      id: "CG-12520",
      fullName: "Claire Gute",
      firstName: "Claire",
      lastName: "Gute",
      email: "claireg@ashtro.dev",
      password: "CA-2017-152156",
      country: "United States",
      city: "Henderson",
      state: "Kentucky",
      role: "admin",
    },
    {
      id: "DV-13045",
      fullName: "Darrin Van Huff",
      firstName: "Darrin",
      lastName: "Huff",
      email: "darrinh@ashtro.dev",
      password: "CA-2017-138688",
      country: "United States",
      city: "Los Angeles",
      state: "California",
      role: "admin",
    },
    {
      id: "SO-20335",
      fullName: "Sean O'Donnell",
      firstName: "Sean",
      lastName: "O'Donnell",
      email: "seand@ashtro.dev",
      password: "US-2016-108966",
      country: "United States",
      city: "Fort Lauderdale",
      state: "Florida",
      role: "user",
    },
    {
      id: "BH-11710",
      fullName: "Brosina Hoffman",
      firstName: "Brosina",
      lastName: "Hoffman",
      email: "brosinah@ashtro.dev",
      password: "CA-2015-115812",
      country: "United States",
      city: "Concord",
      state: "North Carolina",
      role: "user",
    },
    {
      id: "AA-10480",
      fullName: "Andrew Allen",
      firstName: "Andrew",
      lastName: "Allen",
      email: "andrewa@ashtro.dev",
      password: "CA-2018-114412",
      country: "United States",
      city: "Seattle",
      state: "Washington",
      role: "user",
    },
    {
      id: "IM-15070",
      fullName: "Irene Maddox",
      firstName: "Irene",
      lastName: "Maddox",
      email: "irenem@ashtro.dev",
      password: "CA-2017-161389",
      country: "United States",
      city: "Fort Worth",
      state: "Texas",
      role: "user",
    },
    {
      id: "HP-14815",
      fullName: "Harold Pawlan",
      firstName: "Harold",
      lastName: "Pawlan",
      email: "haroldp@ashtro.dev",
      password: "US-2016-118983",
      country: "United States",
      city: "Madison",
      state: "Wisconsin",
      role: "user",
    },
    {
      id: "PK-19075",
      fullName: "Pete Kriz",
      firstName: "Pete",
      lastName: "Kriz",
      email: "petek@ashtro.dev",
      password: "CA-2015-105893",
      country: "United States",
      city: "West Jordan",
      state: "Utah",
      role: "user",
    },
    {
      id: "AG-10270",
      fullName: "Alejandro Grove",
      firstName: "Alejandro",
      lastName: "Grove",
      email: "alejandrog@ashtro.dev",
      password: "CA-2015-167164",
      country: "United States",
      city: "San Francisco",
      state: "California",
      role: "user",
    },
  ];
  const navigate = useNavigate();

  return (
    <div className="relative mt-[64px] mb-[55px]">
      <Navbar />
      <div className="min-h-[100vh] overflow-y-scroll">
        <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base py-2">
          <div className="p-4 rounded">
            <label className="sr-only">Search</label>
            <div className="relative">
              <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                <svg
                  className="w-4 h-4 text-body"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2"
                    d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                  />
                </svg>
              </div>
              <input
                type="text"
                id="input-group-1"
                className="block w-full max-w-96 ps-9 pe-3 py-2 bg-neutral-secondary-medium border border-default-medium rounded text-heading text-sm rounded-base focus:ring-brand focus:border-brand px-3 py-2.5 shadow-xs placeholder:text-body"
                placeholder="Search"
              />
            </div>
          </div>
          <table className="w-full text-sm text-center rtl:text-right text-body">
            <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-default-medium">
              <tr>
                <th scope="col" className="p-4">
                  {/* <div className="flex items-center">
                    <input
                      id="table-checkbox"
                      type="checkbox"
                      value=""
                      className="w-4 h-4 border border-default-medium rounded-xs bg-neutral-secondary-medium focus:ring-2 focus:ring-brand-soft"
                    />
                    <label for="table-checkbox" className="sr-only">
                      Table checkbox
                    </label>
                  </div> */}
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                  User Name
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                  User ID
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                  Email
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                  Address
                </th>
                <th scope="col" className="px-6 py-3  font-medium">
                  Role
                </th>
                <th scope="col" className="px-6 py-3  font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {usersData.map((item) => (
                <tr
                  key={item.id}
                  className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium"
                >
                  <td className="w-4 p-4">
                    <input
                      type="checkbox"
                      className="w-4 h-4 border border-default-medium rounded-xs bg-neutral-secondary-medium focus:ring-2 focus:ring-brand-soft"
                    />
                  </td>

                  <th
                    scope="row"
                    className="px-6 py-4 font-medium text-heading whitespace-nowrap"
                  >
                    {item.fullName}
                  </th>

                  <td className="px-6 py-4">{item.id}</td>
                  <td className="px-6 py-4">{item.email}</td>
                  <td className="px-6 py-4">
                    {item.city}, {item.state}, {item.country}
                  </td>
                  <td className="px-6 py-4">{item.role}</td>

                  <td className="flex justify-center items-center px-6 py-4">
                    <a
                      onClick={() => navigate("/user-details")}
                      className="font-medium text-fg-brand hover:cursor-pointer"
                    >
                      <span class="material-symbols-outlined">edit</span>
                    </a>
                    <a
                      href="#"
                      className="font-medium text-danger hover:cursor-pointer ms-3"
                    >
                      <span class="material-symbols-outlined">delete</span>
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Users;
