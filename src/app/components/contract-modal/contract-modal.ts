import { Component, ElementRef, EventEmitter, inject, Input, Output, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Employee } from '../../models/employee.model';
import { ContractService } from '../../services/contract.service';

@Component({
    selector: 'app-contract-modal',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './contract-modal.html',
    styleUrl: './contract-modal.css'
})
export class ContractModalComponent implements AfterViewInit {
    @Input({ required: true }) employees: Employee[] = [];
    @Input({ required: true }) totalCost = 0;
    @Input({ required: true }) startDate = '';
    @Input({ required: true }) endDate = '';

    @Output() close = new EventEmitter<void>();
    @Output() signed = new EventEmitter<void>();

    @ViewChild('signatureCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;

    contractService = inject(ContractService);

    private ctx!: CanvasRenderingContext2D;
    private isDrawing = false;
    hasSignature = false;

    ngAfterViewInit() {
        this.initCanvas();
    }

    initCanvas() {
        const canvas = this.canvasRef.nativeElement;
        this.ctx = canvas.getContext('2d')!;

        // Set canvas resolution
        canvas.width = canvas.parentElement?.clientWidth || 400;
        canvas.height = 200;

        this.ctx.lineWidth = 2;
        this.ctx.lineCap = 'round';
        this.ctx.strokeStyle = '#000';
    }

    startDrawing(e: MouseEvent | TouchEvent) {
        this.isDrawing = true;
        this.draw(e);
    }

    stopDrawing() {
        this.isDrawing = false;
        this.ctx.beginPath();
    }

    draw(e: MouseEvent | TouchEvent) {
        if (!this.isDrawing) return;

        e.preventDefault();

        const canvas = this.canvasRef.nativeElement;
        const rect = canvas.getBoundingClientRect();

        let clientX, clientY;

        if (e instanceof MouseEvent) {
            clientX = e.clientX;
            clientY = e.clientY;
        } else {
            clientX = e.touches[0].clientX;
            clientY = e.touches[0].clientY;
        }

        const x = clientX - rect.left;
        const y = clientY - rect.top;

        this.ctx.lineTo(x, y);
        this.ctx.stroke();
        this.ctx.beginPath();
        this.ctx.moveTo(x, y);

        this.hasSignature = true;
    }

    clear() {
        const canvas = this.canvasRef.nativeElement;
        this.ctx.clearRect(0, 0, canvas.width, canvas.height);
        this.hasSignature = false;
    }

    confirmSign() {
        if (!this.hasSignature) return;

        const signatureImage = this.canvasRef.nativeElement.toDataURL('image/png');
        this.contractService.generateContract(
            this.employees,
            this.totalCost,
            this.startDate,
            this.endDate,
            signatureImage
        );

        this.signed.emit();
    }
}
