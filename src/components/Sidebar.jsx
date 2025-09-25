import { RxCross2 } from "react-icons/rx";


const Sidebar = ({sidebarOpen, toggleSidebar}) => {
    return (
    <aside className={`bg-gray-950 w-64 p-4 h-dvh text-white  flex flex-col fixed top-0 right-0 z-2 transition-all duration-300 ${sidebarOpen?"translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center justify-between gap mb-5">
            <h1 className="text-xl font-bold">CS - Ticket System</h1>
            <button onClick={toggleSidebar} className="mt-2"><RxCross2 size={20}/></button>
        </div>

           <div className=" space-y-4">
            <ul className="space-y-4">
                <li className='effect2'><a href="#">Home</a></li>
                <li className='effect2'><a href="#">FAQ</a></li>
                <li className='effect2'><a href="#">Changelog</a></li>
                <li className='effect2'><a href="#">Blog</a></li>
                <li className='effect2'><a href="#">Download</a></li>
                <li className='effect2'><a href="#">Contact</a></li>
            </ul>
            <button className="px-5 py-2 text-white rounded cursor-pointer font-semibold bg-linear-to-r from-purple-700 to-purple-500 active:translate-y-[1px] active:scale-99" >+ New Ticket</button>

           </div>
        </aside>
    );
};

export default Sidebar;