import React from "react";
import AiBox from "../components/AiBox";

const MainPage = () => {
  const aiApis = [
    { name: "OpenAI", url: "http://localhost:5000/api/openai/generate" },
    { name: "Gemini", url: "http://localhost:5000/api/gemini/generate" },
    { name: "Profilecity", url: "http://localhost:5000/api/profilecity/generate" },
    { name: "Grok", url: "http://localhost:5000/api/grok/generate" },
    { name: "Cloud", url: "http://localhost:5000/api/cloud/generate" },
  ];

  return (
    <div className="flex flex-wrap gap-6 justify-center p-6">
      {aiApis.map((api, index) => (
        <AiBox key={index} apiName={api.name} apiUrl={api.url}/>
      ))}
    </div>
  );
};

export default MainPage;
