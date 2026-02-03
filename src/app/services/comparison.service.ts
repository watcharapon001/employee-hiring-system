import { Injectable, signal, computed } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class ComparisonService {
    private _compareList = signal<Set<string>>(new Set());

    // Limit max candidates to compare
    readonly MAX_COMPARE = 3;

    compareList = computed(() => this._compareList());
    count = computed(() => this._compareList().size);

    toggle(employeeId: string): boolean {
        const current = new Set(this._compareList());
        if (current.has(employeeId)) {
            current.delete(employeeId);
        } else {
            if (current.size >= this.MAX_COMPARE) {
                return false; // Max limit reached
            }
            current.add(employeeId);
        }
        this._compareList.set(current);
        return true;
    }

    clear() {
        this._compareList.set(new Set());
    }

    isInList(employeeId: string): boolean {
        return this._compareList().has(employeeId);
    }
}
