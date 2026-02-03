import { Injectable, signal, computed } from '@angular/core';
import { Employee } from '../models/employee.model';

export interface Message {
    id: string;
    senderId: string; // 'me' or employeeId
    text: string;
    timestamp: Date;
}

export interface Conversation {
    employeeId: string;
    employeeName: string;
    employeeImage: string;
    lastMessage: string;
    lastMessageTime: Date;
    unreadCount: number;
    messages: Message[];
}

@Injectable({
    providedIn: 'root'
})
export class ChatService {
    // Store all conversations
    private conversations = signal<Map<string, Conversation>>(new Map());

    // Current active chat
    activeChatId = signal<string | null>(null);

    // Derived list for UI
    conversationList = computed(() => {
        return Array.from(this.conversations().values())
            .sort((a, b) => b.lastMessageTime.getTime() - a.lastMessageTime.getTime());
    });

    activeConversation = computed(() => {
        const id = this.activeChatId();
        return id ? this.conversations().get(id) || null : null;
    });

    // Start or open a chat with an employee
    startChat(employee: Employee) {
        const currentMap = new Map(this.conversations());

        if (!currentMap.has(employee.id!)) {
            currentMap.set(employee.id!, {
                employeeId: employee.id!,
                employeeName: `${employee.firstName} ${employee.lastName}`,
                employeeImage: employee.imageUrl,
                lastMessage: '',
                lastMessageTime: new Date(),
                unreadCount: 0,
                messages: []
            });
            this.conversations.set(currentMap);
        }

        this.activeChatId.set(employee.id!);
    }

    sendMessage(text: string) {
        const chatId = this.activeChatId();
        if (!chatId || !text.trim()) return;

        const currentMap = new Map(this.conversations());
        const conv = currentMap.get(chatId)!;

        const newMessage: Message = {
            id: Date.now().toString(),
            senderId: 'me',
            text: text,
            timestamp: new Date()
        };

        // Update conversation
        const updatedConv = {
            ...conv,
            messages: [...conv.messages, newMessage],
            lastMessage: text,
            lastMessageTime: new Date()
        };

        currentMap.set(chatId, updatedConv);
        this.conversations.set(currentMap);

        // Mock reply
        setTimeout(() => this.mockReply(chatId), 1500);
    }

    private mockReply(chatId: string) {
        const currentMap = new Map(this.conversations());
        const conv = currentMap.get(chatId);
        if (!conv) return;

        const replyText = "Thanks for reaching out! I'll get back to you shortly.";
        const replyMessage: Message = {
            id: Date.now().toString(),
            senderId: chatId, // employee is sender
            text: replyText,
            timestamp: new Date()
        };

        const updatedConv = {
            ...conv,
            messages: [...conv.messages, replyMessage],
            lastMessage: replyText,
            lastMessageTime: new Date(),
            unreadCount: this.activeChatId() === chatId ? 0 : conv.unreadCount + 1
        };

        currentMap.set(chatId, updatedConv);
        this.conversations.set(currentMap);
    }

    closeChat() {
        this.activeChatId.set(null);
    }
}
