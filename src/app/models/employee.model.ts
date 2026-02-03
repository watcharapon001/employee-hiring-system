export interface Booking {
    startDate: string; // ISO Date string
    endDate: string;
    clientId: string;
}

export interface Experience {
    role: string;
    company: string;
    start: string;
    end: string;
    description: string;
}

export interface Employee {
    id?: string;
    firstName: string;
    lastName: string;
    position: string;
    rate: number;
    imageUrl: string;
    isAvailable: boolean;
    skills?: string[];
    bookings?: Booking[];
    rating?: number;
    reviewCount?: number;
    // Phase 4: Detailed Profile
    bio?: string;
    resumeUrl?: string;
    socialLinks?: {
        linkedin?: string;
        github?: string;
        portfolio?: string;
    };
    experience?: Experience[];
}
