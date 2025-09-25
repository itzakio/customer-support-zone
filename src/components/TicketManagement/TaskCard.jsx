import React from "react";

const TaskCard = ({ titles, completeHandler }) => {

  return (
    <div className='space-y-2 max-h-[380px] overflow-auto'>
      {
        

      titles.length === 0?<p>Select a ticket to add to Task Status</p>:titles.map((title, idx) => {
        return (
          <div key={idx} className="p-4 bg-white rounded space-y-2 shadow">
            <h4 className="text-black font-semibold">{title}</h4>
            <button onClick={()=>completeHandler(title)} className="w-full py-2 bg-green-600 rounded text-white">
              Complete
            </button>
          </div>
        );
      })
      }
    </div>
  );
};

export default TaskCard;
