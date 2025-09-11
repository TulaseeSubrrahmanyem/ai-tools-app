
// import React from "react";
// import { useNavigate } from "react-router-dom";
// import Cookies from "js-cookie"; // 👈 check auth token

// const AiBox = ({ apiName, apiDescription }) => {
//   const navigate = useNavigate();

//   const handleClick = () => {
//     const token = Cookies.get("authToken"); // check login
//     if (token) {
//       navigate(`/ai/${apiName.toLowerCase()}`); // ✅ logged in → go to AI page
//     } else {
//       navigate("/login"); // ❌ not logged in → go to login
//     }
//   };

//   return (
//     <div className="flex flex-col border gap-4 bg-white rounded-[10px] shadow-lg p-4">
//       <h2 className="text-xl font-semibold text-center mb-2">{apiName}</h2>
//       <h3 className="text-l font-semibold text-center mb-4">{apiDescription}</h3>
//       <button
//         onClick={handleClick}
//         className="w-full bg-[#6D94C5] text-[#F5EFE6] rounded text-center py-2 font-medium hover:bg-[#5579a6] transition"
//       >
//         Start
//       </button>
//     </div>
//   );
// };

// export default AiBox;

import React from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

const AiBox = ({ apiName, apiDescription, apiUrl }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    const token = Cookies.get("authToken");
    if (token) {
      navigate(`/ai/${apiName.toLowerCase()}`);
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="flex flex-col bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl shadow-xl p-6 hover:scale-105 hover:shadow-2xl transition transform duration-300">
      <h2 className="text-2xl font-bold text-center mb-2 text-white">
        {apiName}
      </h2>
      <p className="text-gray-400 text-center mb-6">{apiDescription}</p>
      <button
        onClick={handleClick}
        className="mt-auto w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2 rounded-lg transition"
      >
        Start
      </button>
    </div>
  );
};

export default AiBox;
