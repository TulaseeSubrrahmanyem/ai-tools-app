

// import React, { useState, useEffect, useRef } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { postRequest } from "../utils/api";
// import ReactMarkdown from "react-markdown";
// import remarkGfm from "remark-gfm";
// import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
// import { dracula } from "react-syntax-highlighter/dist/esm/styles/prism";


// const AiPage = () => {
//   const { apiName } = useParams();
//   const navigate = useNavigate();
//   const [input, setInput] = useState("");
//   const [messages, setMessages] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [model, setModel] = useState("");
//   const chatEndRef = useRef(null);

//   // ✅ API URLs
//   const apiUrls = {
//     openai: "http://localhost:5000/generate-Openai",
//     gemini: "http://localhost:5000/api/gemini/generate",
//     profilecity: "http://localhost:5000/api/profilecity/generate",
//     grok: "http://localhost:5000/api/grok/generate",
//     cloud: "http://localhost:5000/api/cloud/generate",
//   };

//   // ✅ Models for each AI
// const modelsMap = {
//   openai: ["gpt-4o-mini", "gpt-3.5-turbo"],   // ✅ removed gpt-4o
//   gemini: ["gemini-1.5-flash", "gemini-pro"],
//   profilecity: ["perplexity-lite", "perplexity-pro"],
//   grok: ["grok-1", "grok-1.5"],
//   cloud: ["claude-3-haiku", "claude-3-sonnet", "claude-3-opus"],
// };

//   const apiUrl = apiUrls[apiName.toLowerCase()];

//   // ✅ Scroll to bottom on new message
//   useEffect(() => {
//     chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages, loading]);

//   // ✅ Set default model
//   useEffect(() => {
//     const key = apiName.toLowerCase();
//     if (modelsMap[key]) {
//       setModel(modelsMap[key][0]);
//     }
//   }, [apiName]);

//   // ✅ Send message
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!input.trim()) return;

//     setMessages((prev) => [...prev, { role: "user", content: input }]);
//     setInput("");
//     setLoading(true);

//     try {
//       const res = await postRequest(apiUrl, { prompt: input, model });
//       setMessages((prev) => [
//         ...prev,
//         { role: "ai", content: res?.message || "No response from API" },
//       ]);
//     } catch (error) {
//       setMessages((prev) => [
//         ...prev,
//         { role: "ai", content: "⚠️ Something went wrong!" },
//       ]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="h-screen bg-black text-white flex flex-col">
//       {/* 🔹 Header (fixed top) */}
//       <header className="flex justify-between items-center px-4 py-3 border-b border-gray-800 bg-gray-950 sticky top-0 z-10">
//         <button
//           onClick={() => navigate(-1)}
//           className="bg-gray-800 hover:bg-gray-700 px-3 py-1 rounded-lg"
//         >
//           ⬅ Back
//         </button>
//         <h2 className="text-xl font-bold capitalize">{apiName} Chat</h2>
//         <select
//           value={model}
//           onChange={(e) => setModel(e.target.value)}
//           className="bg-gray-900 text-white border border-gray-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//         >
//           {modelsMap[apiName.toLowerCase()]?.map((m) => (
//             <option key={m} value={m}>
//               {m}
//             </option>
//           ))}
//         </select>
//       </header>

//       {/* 🔹 Chat area (scrollable middle only) */}
//       <div className="flex-1 overflow-y-auto p-6 space-y-3">
//         {messages.map((msg, i) => (
//           <div
//             key={i}
//             className={`w-full flex ${
//               msg.role === "user" ? "justify-end" : "justify-start"
//             }`}
//           >
//             <div
//               className={`inline-block rounded-2xl px-4 py-3 shadow-md ${
//                 msg.role === "user"
//                   ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white"
//                   : "bg-gray-800 text-gray-200"
//               }`}
//               style={{
//                 maxWidth: "75%",
//                 wordBreak: "break-word",
//                 whiteSpace: "pre-wrap",
//               }}
//             >
//               {msg.content}
//             </div>
//           </div>
//         ))}

//         {loading && (
//           <div className="w-full flex justify-start">
//             <div className="inline-block bg-gray-700 px-4 py-3 rounded-2xl max-w-[60%] animate-pulse">
//               ⏳ AI is thinking...
//             </div>
//           </div>
//         )}
//         <div ref={chatEndRef} />
//       </div>

//       {/* 🔹 Input (fixed bottom) */}
//       <form
//         onSubmit={handleSubmit}
//         className="p-4 border-t border-gray-800 flex items-center gap-3 bg-gray-950 sticky bottom-0 z-10"
//       >
//         <textarea
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           onKeyDown={(e) => {
//             if (e.key === "Enter" && !e.shiftKey) {
//               e.preventDefault();   // prevent newline
//               handleSubmit(e);      // trigger send
//             }
//           }}
//           placeholder="Type your message..."
//           rows="1"
//           className="flex-1 resize-none rounded-xl p-3 bg-gray-900 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />

//         <button
//           type="submit"
//           disabled={loading}
//           className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-xl font-semibold transition disabled:opacity-50 flex items-center justify-center"
//         >
//           {loading ? (
//             <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//           ) : (
//             "Send"
//           )}
//         </button>

//       </form>
//     </div>
//   );
// };

// export default AiPage;


import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { postRequest } from "../utils/api";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { dracula } from "react-syntax-highlighter/dist/esm/styles/prism";

const AiPage = () => {
  const { apiName } = useParams();
  const navigate = useNavigate();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [model, setModel] = useState("");
  const chatEndRef = useRef(null);
  const [copied, setCopied] = React.useState(false);
  // ✅ API URLs
  const apiUrls = {
    openai: "generate-Openai",
    gemini: "generate-gemini",
    profilecity: "http://localhost:5000/api/profilecity/generate",
    grok: "http://localhost:5000/api/grok/generate",
    cloud: "http://localhost:5000/api/cloud/generate",
  };

  // ✅ Models for each AI
  const modelsMap = {
    openai: ["gpt-4o-mini", "gpt-3.5-turbo"],
    gemini: ["gemini-1.5-flash", "gemini-1.5-pro"],
    profilecity: ["perplexity-lite", "perplexity-pro"],
    grok: ["grok-1", "grok-1.5"],
    cloud: ["claude-3-haiku", "claude-3-sonnet", "claude-3-opus"],
  };

  const apiUrl = apiUrls[apiName.toLowerCase()];

  // ✅ Scroll to bottom on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // ✅ Set default model
  useEffect(() => {
    const key = apiName.toLowerCase();
    if (modelsMap[key]) {
      setModel(modelsMap[key][0]);
    }
  }, [apiName]);

  // ✅ Send message
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { role: "user", content: input }]);
    setInput("");
    setLoading(true);

    try {
      const res = await postRequest(`/${apiUrl}`, { prompt: input, model });
      setMessages((prev) => [
        ...prev,
        { role: "ai", content: res?.message || "No response from API" },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { role: "ai", content: "⚠️ Something went wrong!" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen bg-black text-white flex flex-col">
      {/* 🔹 Header */}
      <header className="flex justify-between items-center px-4 py-3 border-b border-gray-800 bg-gray-950 sticky top-0 z-10">
        <button
          onClick={() => navigate(-1)}
          className="bg-gray-800 hover:bg-gray-700 px-3 py-1 rounded-lg"
        >
          ⬅ Back
        </button>
        <h2 className="text-xl font-bold capitalize">{apiName} Chat</h2>
        <select
          value={model}
          onChange={(e) => setModel(e.target.value)}
          className="bg-gray-900 text-white border border-gray-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {modelsMap[apiName.toLowerCase()]?.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </header>

      {/* 🔹 Chat messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-3">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`w-full flex ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`relative inline-block rounded-2xl px-4 py-3 shadow-md ${
                msg.role === "user"
                  ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white"
                  : "bg-gray-800 text-gray-200"
              }`}
              style={{
                maxWidth: "75%",
                wordBreak: "break-word",
                whiteSpace: "pre-wrap",
              }}
            >
              {msg.role === "ai" ? (
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                   code({ inline, className, children, ...props }) {
                      const codeText = String(children).replace(/\n$/, "");
                      const match = /language-(\w+)/.exec(className || "");


                      if (!inline) {
                        return (
                          <div className="relative group">
                            <SyntaxHighlighter
                              style={dracula}
                              language={match ? match[1] : "javascript"} // fallback if no lang
                              PreTag="div"
                              {...props}
                            >
                              {codeText}
                            </SyntaxHighlighter>

                            {/* Copy button */}
                            <button
                              onClick={() => {
                                navigator.clipboard.writeText(codeText);
                                setCopied(true);
                                setTimeout(() => setCopied(false), 2000); // reset after 2s
                              }}
                              className={`absolute top-2 right-2 text-xs px-2 py-1 rounded transition
                                ${copied ? "bg-green-600 text-white" : "bg-gray-700 hover:bg-gray-600 text-white"}`}
                            >
                              {copied ? "Copied!" : "Copy"}
                            </button>
                          </div>
                        );
                      }

                      // Inline code
                      return (
                        <code className="bg-gray-900 px-1 py-0.5 rounded" {...props}>
                          {children}
                        </code>
                      );
                    }

                  }}
                >
                  {msg.content}
                </ReactMarkdown>
              ) : (
                msg.content
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="w-full flex justify-start">
            <div className="inline-block bg-gray-700 px-4 py-3 rounded-2xl max-w-[60%] animate-pulse">
              ⏳ AI is thinking...
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* 🔹 Input */}
      <form
        onSubmit={handleSubmit}
        className="p-4 border-t border-gray-800 flex items-center gap-3 bg-gray-950 sticky bottom-0 z-10"
      >
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onInput={(e) => {
            e.target.style.height = "auto";
            e.target.style.height = e.target.scrollHeight + "px";
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
          placeholder="Type your message..."
          rows="1"
          className="flex-1 resize-none rounded-xl p-3 bg-gray-900 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-xl font-semibold transition disabled:opacity-50 flex items-center justify-center"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            "Send"
          )}
        </button>
      </form>
    </div>
  );
};

export default AiPage;
