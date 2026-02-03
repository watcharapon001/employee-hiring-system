import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Employee } from '../../models/employee.model';
import { ChatService } from '../../services/chat.service';

@Component({
    selector: 'app-employee-detail-modal',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './employee-detail-modal.html',
    styleUrl: './employee-detail-modal.css'
})
export class EmployeeDetailModalComponent {
    @Input({ required: true }) employee!: Employee;
    @Output() close = new EventEmitter<void>();
    @Output() hire = new EventEmitter<void>();

    chatService = inject(ChatService);

    onHire() {
        this.hire.emit();
    }

    onMessage() {
        this.chatService.startChat(this.employee);
        this.close.emit();
    }
}
