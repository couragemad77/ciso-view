import React, { useState } from 'react';
import { Bot, User } from 'lucide-react';

const MagicPad = () => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');

  const handleSubmit = () => {
    // Simulate AI response
    setResponse(`This is a simulated response to your prompt: "${prompt}"`);
  };

  return (
    <div className="p-4 border rounded-lg shadow-lg bg-white w-full max-w-md">
      <div className="flex items-center mb-4">
        <User className="mr-2" />
        <textarea
          className="w-full p-2 border rounded"
          placeholder="Enter your prompt here..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
      </div>
      <button
        className="w-full py-2 px-4 bg-blue-500 text-white rounded hover:bg-blue-600"
        onClick={handleSubmit}
      >
        Generate Response
      </button>
      {response && (
        <div className="mt-4 p-4 border rounded bg-gray-50">
          <div className="flex items-center">
            <Bot className="mr-2" />
            <p>{response}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MagicPad;
