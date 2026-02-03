import { Component, inject, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ComparisonService } from '../../services/comparison.service';

@Component({
    selector: 'app-comparison-floating-bar',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './comparison-floating-bar.html',
})
export class ComparisonFloatingBarComponent {
    comparisonService = inject(ComparisonService);

    @Output() openComparison = new EventEmitter<void>();

    count = this.comparisonService.count;

    clear() {
        this.comparisonService.clear();
    }

    viewComparison() {
        this.openComparison.emit();
    }
}
