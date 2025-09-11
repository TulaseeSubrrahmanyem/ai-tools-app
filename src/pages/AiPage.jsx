import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { postRequest } from "../utils/api";
 
const AiPage = () => {
  const { apiName } = useParams();  // Fetch apiName from URL
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
 
  const apiUrls = {
    "openai": "http://localhost:5000/generate-Openai",
    "gemini": "http://localhost:5000/api/gemini/generate",
    "profilecity": "http://localhost:5000/api/profilecity/generate",
    "grok": "http://localhost:5000/api/grok/generate",
    "cloud": "http://localhost:5000/api/cloud/generate"
  };
 
  const apiUrl = apiUrls[apiName.toLowerCase()]; // Dynamically get API URL from `apiName`
 
  const handlePromptChange = (e) => {
    setPrompt(e.target.value);
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResponse("");

 
    try {

const res = await postRequest(apiUrl, { prompt });
console.log("res",res.message)
      setResponse(res?.message || "No response from API");
    } catch (error) {
      console.error("Error:", error);
      setResponse("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };
 
  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold text-center mb-4">{apiName} API</h2>
      <form onSubmit={handleSubmit} className="flex flex-col items-center">
        <textarea
          value={prompt}
          onChange={handlePromptChange}
          placeholder="Enter your prompt..."
          rows="5"
          className="w-full p-2 border border-gray-300 rounded-lg mb-4"
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-500 text-white py-2 rounded-lg"
        >
          {loading ? "Loading..." : "Generate Response"}
        </button>
      </form>
      {response && (
        <div className="mt-4 p-4 bg-gray-100 rounded-lg">
          <h3 className="font-semibold text-lg">Response:</h3>
          <p>{response}</p>
        </div>
      )}
    </div>
  );
};
 
export default AiPage;