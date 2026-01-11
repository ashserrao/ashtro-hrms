import Navbar from "./navbar";
import Footer from "./footer";

function Dashboard() {
  return (
    <div className="relative mt-[64px] mb-[55px]">
      <Navbar />
      <div className="min-h-[100vh] overflow-y-scroll">
        <h1>Dashboard</h1>
      </div>
      <Footer />
    </div>
  );
}

export default Dashboard;
