import React from "react";
import AiBox from "../components/AiBox";

const MainPage = () => {
  const aiApis = [
    { name: "OpenAI", url: "http://localhost:5000/api/openai/generate",description: "Advanced AI language model by OpenAI", },
    { name: "Gemini", url: "http://localhost:5000/api/gemini/generate",description: "Google's multimodal AI system", },
    { name: "Profilecity", url: "http://localhost:5000/api/profilecity/generate",description: "Specialized profile generation AI", },
    { name: "Grok", url: "http://localhost:5000/api/grok/generate" ,description: "xAI's conversational AI model",},
    { name: "Cloud", url: "http://localhost:5000/api/cloud/generate" ,description: "Cloud-based AI processing",},
  ];

  return (
<div className="p-4">
<h1 className="text-4xl font-bold mb-2 text-center">AI Services Hub</h1>
<div className="grid grid-cols-3 gap-4">

    {aiApis.map((api, index) => (
<div key={index} className="">
<AiBox apiName={api.name} apiDescription={api.description}/>
</div>

    ))}
</div>
</div>

 



  );
};

export default MainPage;
