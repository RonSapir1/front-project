
export const mockConversations = [
    {
        conversationId: "c1",
        userId: "123",
        createdAt: "2026-03-30T10:00:00Z",
        title: "Welcome Chat"
    },
    {
        conversationId: "c2",
        userId: "123",
        createdAt: "2026-03-31T09:00:00Z",
        title: "React Questions"
    }
];

export const mockMessages = {
    "c1": [
        { messageId: "m1", conversationId: "c1", sender: "user", text: "Hello", createdAt: "2026-03-30T10:01:00Z" },
        { messageId: "m2", conversationId: "c1", sender: "bot", text: "Hi there! How can I help you today?", createdAt: "2026-03-30T10:01:05Z" }
    ],
    "c2": [
        { messageId: "m3", conversationId: "c2", sender: "user", text: "How do I create a component?", createdAt: "2026-03-31T09:05:00Z" },
        { messageId: "m4", conversationId: "c2", sender: "bot", text: "You can create a React component using a standard JavaScript function.", createdAt: "2026-03-31T09:05:10Z" }
    ]
};