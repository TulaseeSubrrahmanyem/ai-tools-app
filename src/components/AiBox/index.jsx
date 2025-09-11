// import React, { useState } from 'react';

// const AiBox = ({ apiName, apiUrl }) => {
//   const [prompt, setPrompt] = useState('');
//   const [response, setResponse] = useState('');
//   const [loading, setLoading] = useState(false);

//   const handlePromptChange = (e) => {
//     setPrompt(e.target.value);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const res = await fetch(apiUrl, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({ prompt }),
//       });

//       const data = await res.json();
//       setResponse(data.message || 'No response from API');
//     } catch (error) {
//       console.error('Error:', error);
//       setResponse('Something went wrong!');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="bg-white p-6 rounded-lg shadow-lg w-full sm:w-1/2 md:w-1/3 lg:w-1/5">
//       <h2 className="text-xl font-semibold text-center mb-4">{apiName}</h2>
//       <form onSubmit={handleSubmit}>
//         <textarea
//           value={prompt}
//           onChange={handlePromptChange}
//           placeholder="Enter your prompt..."
//           rows="5"
//           className="w-full p-2 border border-gray-300 rounded-lg mb-4"
//         />
//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full bg-blue-500 text-white py-2 rounded-lg"
//         >
//           {loading ? 'Loading...' : 'Generate Response'}
//         </button>
//       </form>
//       {response && (
//         <div className="mt-4 p-4 bg-gray-100 rounded-lg">
//           <h3 className="font-semibold text-lg">Response:</h3>
//           <p>{response}</p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AiBox;

import React from "react";
import { useNavigate } from "react-router-dom";

const AiBox = ({ apiName,apiDescription }) => {
  const navigate = useNavigate(); // Initialize the navigate function

  const handleClick = () => {
    navigate(`/ai/${apiName.toLowerCase()}`); // Navigate to the desired URL when the button is clicked
  };

  return (
    <div className="flex flex-col border gap-4 bg-white rounded-[10px] shadow-lg p-4">
      <h2 className="text-xl font-semibold text-center mb-2">{apiName}</h2>
      <h3 className="text-l font-semibold text-center mb-4">{apiDescription}</h3>
      <button
        onClick={handleClick} // Button click handler
        className="w-full bg-[#6D94C5] text-[#F5EFE6] rounded-4 text-center "
        
      >
        Start
      </button>
    </div>
  );
};

export default AiBox;

