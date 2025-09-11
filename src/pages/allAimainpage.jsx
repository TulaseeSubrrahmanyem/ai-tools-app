// import React from "react";
// import AiBox from "../components/AiBox";

// const MainPage = () => {
//   const aiApis = [
//     { name: "OpenAI", url: "http://localhost:5000/api/openai/generate",description: "Advanced AI language model by OpenAI", },
//     { name: "Gemini", url: "http://localhost:5000/api/gemini/generate",description: "Google's multimodal AI system", },
//     { name: "Perplexity", url: "http://localhost:5000/api/profilecity/generate",description: "Specialized profile generation AI", },
//     { name: "Grok", url: "http://localhost:5000/api/grok/generate" ,description: "xAI's conversational AI model",},
//     { name: "Claude", url: "http://localhost:5000/api/cloud/generate" ,description: "Cloud-based AI processing",},
//   ];

//   return (
// <div className="p-4">
// <h1 className="text-4xl font-bold mb-2 text-center">AI Services Hub</h1>
// <div className="grid grid-cols-3 gap-4">

//     {aiApis.map((api, index) => (
// <div key={index} className="">
// <AiBox apiName={api.name} apiDescription={api.description}/>
// </div>

//     ))}
// </div>
// </div>

 



//   );
// };

// export default MainPage;
import React from "react";
 import AiBox from "../components/AiBox";

const aiApis = [
  {
    apiName: "OpenAI",
    apiDescription: "Advanced AI language model by OpenAI",
    url: "generate-Openai",
    models: ["gpt-4o-mini", "gpt-4o", "gpt-3.5-turbo"], // 👈 add models
  },
  {
    apiName: "Gemini",
    apiDescription: "Google's multimodal AI system",
    url: "generate-gemini",
    models: ["gemini-1.5-flash", "gemini-pro"],
  },
  {
    apiName: "Perplexity",
    apiDescription: "Specialized profile generation AI",
    url: "http://localhost:5000/api/profilecity/generate",
    models: ["perplexity-lite", "perplexity-pro"],
  },
  {
    apiName: "Grok",
    apiDescription: "xAI's conversational AI model",
    url: "http://localhost:5000/api/grok/generate",
    models: ["grok-1", "grok-1.5"],
  },
  {
    apiName: "Claude",
    apiDescription: "Cloud-based AI processing",
    url: "http://localhost:5000/api/cloud/generate",
    models: ["claude-3-haiku", "claude-3-sonnet", "claude-3-opus"],
  },
];

const MainPage = () => {
  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-4xl font-bold text-center mb-12 tracking-wide">
        🚀 AI Services Hub
      </h1>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {aiApis.map((api, index) => (
          <AiBox
            key={index}
            apiName={api.apiName}
            apiDescription={api.apiDescription}
            apiUrl={api.url}
            models={api.models} 
          />
        ))}
      </div>
    </div>
  );
};

export default MainPage;
