import { FaTrashAlt } from "react-icons/fa";
const ResolvedCard = ({ resolved, deleteHandler }) => {

  return (
    <div className="space-y-2 max-h-[380px] overflow-auto">
      {
      
      resolved.length === 0?<p className="mb-5">No resolved tasks yet.</p>:resolved.map((solved, idx) => {
        return (
          <div key={idx} className="p-4 bg-white rounded space-y-2 shadow">
            <h4 className="text-black font-semibold">{solved}</h4>
            <div className="flex gap-4">
              <button className="w-full py-2 bg-green-100 rounded text-green-700">
                Completed
              </button>
              <button onClick={()=>deleteHandler(solved)} className="w-12 py-2 bg-red-100 rounded text-red-500 flex justify-center items-center">
                <FaTrashAlt />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ResolvedCard;
