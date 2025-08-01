import { useState } from 'react';
import { Chatbot } from 'supersimpledev';
import LoadingSpinner from '../assets/loading-spinner.gif';
import './ChatInput.css';

function ChatInput({ chatMessages, setChatMessages }) {
  const [ inputText, setInputText ] = useState("");
  const [ isLoading, setIsLoading ] = useState(false);

  function saveInputText(event) {
    setInputText(event.target.value)
  }

  async function sendMessage() {
    if (isLoading || !inputText) return;
    const robotResponseId = crypto.randomUUID()
    const newChatMessages = [...chatMessages, {
      message: inputText, 
      sender: "user", 
      id: crypto.randomUUID()
    },
    {
      message: <img src={LoadingSpinner} className="chat-message-loading" />, 
      sender: "robot", 
      id: robotResponseId
    }]
    // State doesnt update immediately
    // it is updated after all of the code is finished
    setChatMessages(newChatMessages);
    setInputText("");

    setIsLoading(true);
    const response = await Chatbot.getResponseAsync(inputText);
    setIsLoading(false);

    const filteredArray = newChatMessages.filter((chatMessage) => chatMessage.id !== robotResponseId)
    

    setChatMessages([...filteredArray, {
      message: response, 
      sender: "robot", 
      id: robotResponseId
    }]);

    
  }

  return (
    <div className="chat-input-container">
      <input 
        placeholder="Send a message to Chatbot" 
        size="30"
        onChange={saveInputText}
        value={inputText}
        className="chat-input"
      />
      <button
        onClick={sendMessage}
        className="send-button"
      >Send</button>
    </div>
  );
}


export default ChatInput