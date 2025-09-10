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
import { Link } from "react-router-dom";

const AiBox = ({ apiName, apiUrl }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg w-full sm:w-1/2 md:w-1/3 lg:w-1/5">
      <h2 className="text-xl font-semibold text-center mb-4">{apiName}</h2>
      <Link to={`/ai/${apiName.toLowerCase()}`} className="w-full bg-blue-500 text-white py-2 rounded-lg text-center block">
        Use {apiName}
      </Link>
    </div>
  );
};

export default AiBox;
