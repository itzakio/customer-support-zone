import { TbMenu2 } from "react-icons/tb";

const Navbar = ({toggleSidebar,toggleTaskbar}) => {
    return (
        <nav className="shadow bg-gray-950 text-white">
        <div className="max-w-7xl mx-auto p-4 h-16 flex justify-between items-center">
           <h1 className="text-2xl font-bold">CS — Ticket System</h1>
           <div className="lg:flex gap-4 items-center">
            <ul className="hidden lg:flex gap-4">
                <li className='effect2'><a href="#">Home</a></li>
                <li className='effect2'><a href="#">FAQ</a></li>
                <li className='effect2'><a href="#">Changelog</a></li>
                <li className='effect2'><a href="#">Blog</a></li>
                <li className='effect2'><a href="#">Download</a></li>
                <li className='effect2'><a href="#">Contact</a></li>
            </ul>
            <button className="hidden lg:block px-5 py-2 text-white rounded cursor-pointer font-semibold bg-linear-to-r from-purple-700 to-purple-500 active:translate-y-[1px] active:scale-99" >+ New Ticket</button>
           <div className="flex gap-4">
             <button onClick={toggleTaskbar} className=" xl:hidden text-xl font-bold size-8 flex items-center justify-center bg-linear-to-r from-purple-700 to-purple-500 rounded active:translate-y-[1px] active:scale-99">T</button>
            <div onClick={toggleSidebar} className=" lg:hidden size-8 flex items-center justify-center bg-gradient-to-r from-green-400 to-green-800 rounded active:translate-y-[1px] active:scale-99"><TbMenu2 className="text-white" size={20} /></div>
           </div>
           </div>
        </div>
        </nav>
    );
};

export default Navbar;