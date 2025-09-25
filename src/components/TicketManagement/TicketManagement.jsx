import React, { use, useState } from 'react';
import CountBox from './CountBox';
import Tickets from './Tickets';
import TaskCard from './TaskCard';
import ResolvedCard from './ResolvedCard';
import { RxCross2 } from "react-icons/rx";
import { toast } from 'sonner';


const TicketManagement = ({DataPromise, taskBarOpen, toggleTaskbar}) => {
    const allTickets = use(DataPromise);
    const [tickets, setTickets] = useState(allTickets)
    const [resolved, setResolved] = useState([])
    

    const filteredTicket = tickets.filter(ticket => ticket.status == "In Progress");
    const filteredTitle = filteredTicket.map(tick => tick.title)
    
    const [titles, setTitles] = useState(filteredTitle)


    const deleteHandler = (deleteTitle) =>{
        toast.success("Task Dleteted")
        const remainingResolved = resolved.filter(title => title !== deleteTitle);
        setResolved(remainingResolved);
    }

    const statusHandler = (ticketId) =>{
        const updatedTask =  tickets.find(ticket => ticket.id === ticketId)
        updatedTask.status = "In Progress"

        const remainingTasks = tickets.filter(ticket => ticket.id !== ticketId)
        
        setTickets([updatedTask, ...remainingTasks]);

        titles.find(title=> title === updatedTask.title)?toast.warning("Ticket already in progress"): toast.success("Task in progress"), setTitles([updatedTask.title, ...titles]);
        

    }

        

    const completeHandler = (ticketTitle) =>{
        toast.success("Task Completed")
        const updatedTickets = tickets.filter(ticket => ticket.title !== ticketTitle)
        setTickets(updatedTickets);

        const updatedTitles = titles.filter(title => title !== ticketTitle);
        setTitles(updatedTitles);
        
        const resolvedTitle = titles.find(title => title === ticketTitle);
        setResolved([resolvedTitle, ...resolved])

    }





    return (
        <div className='bg-gray-100'>
        <div className='max-w-7xl mx-auto p-4 '>
            <CountBox filteredTitle={filteredTitle} resolved={resolved}></CountBox>

            <div className='grid grid-cols-4 gap-5'>
                <div className='min-h-[100px] col-span-4 xl:col-span-3'>
                    <h2 className='text-2xl font-semibold text-gray-600 mb-4'>Customer Tickets</h2>
                    <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
                        {
                            tickets.length === 0?<p className='text-center text-4xl text-gray-600 col-span-2'>No Tickets</p>:tickets.map(ticket => <Tickets key={ticket.id} ticket={ticket} statusHandler={statusHandler}></Tickets>)
                        }
                        

                    </div>
                </div>

                <div className={`${taskBarOpen?"translate-x-0" : "-translate-x-full"} z-1 overflow-auto transition-all duration-300 fixed top-0 left-0 bg-gray-950 xl:bg-transparent  h-dvh px-4 w-[300px] xl:static xl:translate-x-0 text-white xl:text-gray-600 min-h-[100px]`}>
                    <div className='xl:mt-0'>
                        <div className='flex justify-between'>
                            <h2 className='text-2xl font-semibold mt-4    mb-4'>Task Status</h2>
                            <button onClick={toggleTaskbar} className="mt-2 xl:hidden"><RxCross2 size={20}/></button>
                        </div>
                        <div >
                            <TaskCard titles={titles} completeHandler={completeHandler}></TaskCard>
                        </div>
                    </div>

                     <div className=' mt-4'>
                        <h2 className='text-2xl font-semibold  mb-4'>Resolved Task</h2>
                        <div >
                            <ResolvedCard resolved={resolved} deleteHandler={deleteHandler}></ResolvedCard>
                        </div>
                    </div>
                </div>
                
            </div>
        </div>
        </div>
    );
};

export default TicketManagement;