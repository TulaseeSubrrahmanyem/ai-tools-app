// import React from 'react';
// import AiBox from './AiBox';

// const App = () => {
//   const aiApis = [
//     {
//       name: 'OpenAI',
//       url: 'http://localhost:5000/api/openai/generateOpenai', // Update with your backend API endpoint
//     },
//     {
//       name: 'Gemini',
//       url: 'http://localhost:5000/api/gemini/generate', // Example endpoint for Gemini API
//     },
//     {
//       name: 'Profilecity',
//       url: 'http://localhost:5000/api/profilecity/generate',
//     },
//     {
//       name: 'Grok',
//       url: 'http://localhost:5000/api/grok/generate',
//     },
//     {
//       name: 'Cloud',
//       url: 'http://localhost:5000/api/cloud/generate',
//     },
//   ];

//   return (
//     <div className="flex flex-wrap gap-6 justify-center p-6">
//       {aiApis.map((api, index) => (
//         <AiBox key={index} apiName={api.name} apiUrl={api.url} />
//       ))}
//     </div>
//   );
// };

// export default App;


import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import RoutesComponent from "./Routes";  // Import the RoutesComponent

const App = () => {
  return (
    <Router>
      <div className="flex flex-wrap gap-6 justify-center p-6">
        {/* Render routes from Routes.js */}
        <RoutesComponent />
      </div>
    </Router>
  );
};

export default App;
