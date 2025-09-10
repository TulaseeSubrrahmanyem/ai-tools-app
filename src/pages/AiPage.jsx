import React, { useState } from "react";
import { useParams } from "react-router-dom";

const AiPage = () => {
  const { apiName ,apiUrl} = useParams(); // Get the API name from the URL (e.g., openai, gemini)
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePromptChange = (e) => {
    setPrompt(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // const apiUrl = `http://localhost:5000/api/${apiName.toLowerCase()}/generate-Openai`; // API URL based on the selected AI

    try {
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();
      setResponse(data.message || "No response from API");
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
