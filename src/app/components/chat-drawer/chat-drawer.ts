import { Component, inject, signal, ElementRef, ViewChild, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatService } from '../../services/chat.service';

@Component({
    selector: 'app-chat-drawer',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './chat-drawer.html',
    styleUrl: './chat-drawer.css'
})
export class ChatDrawerComponent {
    chatService = inject(ChatService);

    isOpen = signal(false);
    newMessage = signal('');

    @ViewChild('scrollContainer') private scrollContainer!: ElementRef;

    constructor() {
        // Auto-scroll to bottom of active chat
        effect(() => {
            const active = this.chatService.activeConversation();
            if (active && active.messages.length > 0) {
                setTimeout(() => this.scrollToBottom(), 100);
            }
        });

        // Auto-open drawer if a chat becomes active
        effect(() => {
            if (this.chatService.activeChatId()) {
                this.isOpen.set(true);
            }
        }, { allowSignalWrites: true });
    }

    toggleDrawer() {
        this.isOpen.update(v => !v);
    }

    selectChat(employeeId: string) {
        this.chatService.activeChatId.set(employeeId);
    }

    backToList() {
        this.chatService.closeChat();
    }

    sendMessage() {
        if (this.newMessage().trim()) {
            this.chatService.sendMessage(this.newMessage());
            this.newMessage.set('');
        }
    }

    private scrollToBottom(): void {
        try {
            this.scrollContainer.nativeElement.scrollTop = this.scrollContainer.nativeElement.scrollHeight;
        } catch (err) { }
    }
}
