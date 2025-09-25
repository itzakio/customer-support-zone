import { Suspense, useState } from "react";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import TicketManagement from "./components/TicketManagement/TicketManagement";
import Sidebar from "./components/Sidebar";
import { Toaster } from "sonner";

const fetchData = async () => {
  const res = await fetch("/data.json");
  return res.json();
};

const DataPromise = fetchData();

function App() {
  const [sidebarOpen, setSidebarOPen] = useState(false);
  const [taskBarOpen, setTaskBarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOPen(!sidebarOpen);
  };
  const toggleTaskbar = () => {
    setTaskBarOpen(!taskBarOpen);
  };
  console.log(taskBarOpen);

  return (
    <>
      <Navbar
        toggleSidebar={toggleSidebar}
        toggleTaskbar={toggleTaskbar}
      ></Navbar>
      <Sidebar
        sidebarOpen={sidebarOpen}
        toggleSidebar={toggleSidebar}
      ></Sidebar>

      <Suspense
        fallback={
          <div className="w-full h-dvh flex items-center justify-center bg-gray-100">
            <span className="loading loading-bars loading-xl text-black"></span>
          </div>
        }
      >
        <TicketManagement
          DataPromise={DataPromise}
          taskBarOpen={taskBarOpen}
          toggleTaskbar={toggleTaskbar}
        ></TicketManagement>
      </Suspense>

      <Footer></Footer>

      <Toaster
        position="top-right" 
        richColors 
        closeButton 
        duration={3000} 
        theme="light" 
      />
    </>
  );
}

export default App;
