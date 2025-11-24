import { useState } from 'react';
import API from '../services/api';


function ChatBot() {
const [messages, setMessages] = useState([]);
const [input, setInput] = useState('');


const sendMessage = async () => {
const res = await API.post('/chat/message', { message: input });
setMessages([...messages, { from: 'user', text: input }, { from: 'bot', text: res.data.reply }]);
setInput('');
};


return (
<div className="container mt-4">
<h3>Psychological Support Chatbot</h3>
<div className="border p-3 rounded" style={{ height: '400px', overflowY: 'scroll' }}>
{messages.map((msg, i) => (
<div key={i} className={msg.from === 'user' ? 'text-end' : 'text-start'}>
<p><b>{msg.from}</b>: {msg.text}</p>
</div>
))}
</div>
<div className="mt-3 d-flex">
<input className="form-control" value={input} onChange={(e) => setInput(e.target.value)} />
<button className="btn btn-primary ms-2" onClick={sendMessage}>Send</button>
</div>
</div>
);
}


export default ChatBot;