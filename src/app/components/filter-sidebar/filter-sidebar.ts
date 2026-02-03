import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface FilterState {
    text: string;
    maxPrice: number;
    skills: Set<string>;
}

@Component({
    selector: 'app-filter-sidebar',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './filter-sidebar.html',
    styleUrl: './filter-sidebar.css'
})
export class FilterSidebarComponent {
    @Input() minPrice = 0;
    @Input() maxPrice = 2000;
    @Input() availableSkills: string[] = [];

    @Output() filterChange = new EventEmitter<FilterState>();

    searchText = '';
    currentMaxPrice = 2000;
    selectedSkills = new Set<string>();

    ngOnInit() {
        this.currentMaxPrice = this.maxPrice;
    }

    ngOnChanges() {
        // Ensure max price doesn't exceed new limits if data updates
        if (this.currentMaxPrice > this.maxPrice) {
            this.currentMaxPrice = this.maxPrice;
        }
    }

    onSearchChange(text: string) {
        this.searchText = text;
        this.emitFilterChange();
    }

    onPriceChange(price: number | string) { // input range can return string
        this.currentMaxPrice = Number(price);
        this.emitFilterChange();
    }

    toggleSkill(skill: string) {
        if (this.selectedSkills.has(skill)) {
            this.selectedSkills.delete(skill);
        } else {
            this.selectedSkills.add(skill);
        }
        this.emitFilterChange();
    }

    resetFilters() {
        this.searchText = '';
        this.currentMaxPrice = this.maxPrice;
        this.selectedSkills.clear();
        this.emitFilterChange();
    }

    private emitFilterChange() {
        this.filterChange.emit({
            text: this.searchText,
            maxPrice: this.currentMaxPrice,
            skills: this.selectedSkills
        });
    }
}
