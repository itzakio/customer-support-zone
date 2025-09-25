import { FaCalendarAlt } from "react-icons/fa";
import { FaCircle } from "react-icons/fa";


const Tickets = ({ticket, statusHandler}) => {
    return (
                        <div onClick={()=>statusHandler(ticket.id)} className='p-4 h-full text-gray-500 bg-white space-y-2 rounded shadow'>
                            <div className='flex justify-between items-center'>
                                <h4 className='text-lg font-medium text-gray-700'>{ticket.title}</h4>
                                <p className={`shrink-0 flex gap-1 items-center px-3 py-0.5 rounded-full ${ticket.status == "Open"?"bg-green-200 text-green-700":"bg-yellow-200 text-yellow-700"}`}><FaCircle size={10} />{ticket.status}</p>
                            </div>
                            <p >{ticket.description}</p>
                            <div className='text-sm flex flex-col md:flex-row space-y-2 justify-between'>
                                <div className='flex justify-between md:justify-start gap-3 font-medium'>
                                    <p>#{ticket.id}</p>
                                    <p className={`${ticket.priority=="LOW PRIORITY"?"text-green-500":ticket.priority == "MEDIUM PRIORITY"?"text-yellow-500":"text-red-500"}`}>{ticket.priority}</p>
                                </div>
                                <div className='flex justify-between md:justify-start gap-3'>
                                    <p className="text-gray-600 font-semibold">{ticket.customer}</p>
                                    <p className="flex gap-1 items-center"><FaCalendarAlt size={18} /> {ticket.createdAt}</p>
                                </div>
                            </div>
                        </div>
    );
};

export default Tickets;