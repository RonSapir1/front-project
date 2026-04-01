import React, { useState } from 'react';
import './ChatLayout.css';
import { mockConversations, mockMessages } from '../services/mockData';

const ChatLayout = ({ user, onLogout }) => {
    const [conversations, setConversations] = useState(mockConversations);
    const [messages, setMessages] = useState(mockMessages);
    const [activeConversationId, setActiveConversationId] = useState(null);
    const [inputValue, setInputValue] = useState('');
    const [isBotTyping, setIsBotTyping] = useState(false);

    const activeMessages = activeConversationId ? (messages[activeConversationId] || []) : [];

    const handleNewChat = () => {
        setActiveConversationId(null);
    };

    const handleSelectConversation = (id) => {
        setActiveConversationId(id);
    };

    const handleDeleteConversation = (e, id) => {
        e.stopPropagation();

        const updatedConversations = conversations.filter(conv => conv.conversationId !== id);
        setConversations(updatedConversations);

        if (activeConversationId === id) {
            setActiveConversationId(null);
        }
    };

    const handleSendMessage = (e) => {
        if (e) e.preventDefault();
        if (!inputValue.trim()) return;

        let currentConvId = activeConversationId;

        if (!currentConvId) {
            currentConvId = `c_${Date.now()}`;
            const newConv = {
                conversationId: currentConvId,
                userId: user?.userId || "123",
                createdAt: new Date().toISOString(),
                title: inputValue.substring(0, 20) + "..."
            };
            setConversations([newConv, ...conversations]);
            setActiveConversationId(currentConvId);
        }

        const newUserMsg = {
            messageId: `m_${Date.now()}`,
            conversationId: currentConvId,
            sender: "user",
            text: inputValue,
            createdAt: new Date().toISOString()
        };

        setMessages(prev => ({
            ...prev,
            [currentConvId]: [...(prev[currentConvId] || []), newUserMsg]
        }));

        setInputValue('');
        setIsBotTyping(true);

        setTimeout(() => {
            const botMsg = {
                messageId: `b_${Date.now()}`,
                conversationId: currentConvId,
                sender: "bot",
                text: "This is a simulated response from the backend. How can I assist you further?",
                createdAt: new Date().toISOString()
            };

            setMessages(prev => ({
                ...prev,
                [currentConvId]: [...(prev[currentConvId] || []), botMsg]
            }));
            setIsBotTyping(false);
        }, 1500);
    };

    return (
        <div className="chat-layout-container">
            <aside className="sidebar">
                <div className="sidebar-header">
                    <h2>Rons chatbot</h2>
                    <button className="new-chat-btn" onClick={handleNewChat}>+ New Chat</button>
                </div>

                <div className="conversation-list">
                    {conversations.length === 0 ? (
                        <div className="empty-sidebar">No conversations yet.</div>
                    ) : (
                        conversations.map(conv => (
                            <div
                                key={conv.conversationId}
                                className={`conversation-item ${activeConversationId === conv.conversationId ? 'active' : ''}`}
                                onClick={() => handleSelectConversation(conv.conversationId)}
                            >
                                <span className="conv-title">{conv.title || 'Conversation'}</span>
                                <button
                                    className="delete-conv-btn"
                                    onClick={(e) => handleDeleteConversation(e, conv.conversationId)}
                                    title="Delete chat"
                                >
                                    ✕
                                </button>
                            </div>
                        ))
                    )}
                </div>

                <div className="sidebar-footer">
                    <span className="user-name">{user?.username}</span>
                    <button onClick={onLogout} className="logout-btn">Logout</button>
                </div>
            </aside>

            <main className="main-chat-area">
                {!activeConversationId && activeMessages.length === 0 ? (
                    <div className="chat-messages-empty">
                        <p>Select a conversation or type a message to start a new chat</p>
                    </div>
                ) : (
                    <div className="messages-container">
                        {activeMessages.map(msg => (
                            <div key={msg.messageId} className={`message-wrapper ${msg.sender}`}>
                                <div className={`message-bubble ${msg.sender}`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isBotTyping && (
                            <div className="message-wrapper bot">
                                <div className="message-bubble bot typing-indicator">
                                    Bot is typing...
                                </div>
                            </div>
                        )}
                    </div>
                )}

                <form className="message-input-area" onSubmit={handleSendMessage}>
                    <input
                        type="text"
                        placeholder="Type your message..."
                        className="message-input"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        disabled={isBotTyping}
                    />
                    <button type="submit" className="send-btn" disabled={!inputValue.trim() || isBotTyping}>
                        Send
                    </button>
                </form>
            </main>
        </div>
    );
};

export default ChatLayout;