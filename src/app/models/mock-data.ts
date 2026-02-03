import { Employee } from './employee.model';

export const MOCK_EMPLOYEES: Employee[] = [
    {
        id: '1',
        firstName: 'Alex',
        lastName: 'Johnson',
        position: 'Senior Developer',
        rate: 850,
        imageUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Alex',
        isAvailable: true,
        skills: ['Angular', 'TypeScript', 'Node.js'],
        rating: 4.8,
        reviewCount: 15,
        bio: 'Passionate Senior Developer with over 8 years of experience building scalable web applications. Expert in Angular ecosystem and state management.',
        socialLinks: {
            linkedin: 'https://linkedin.com',
            github: 'https://github.com'
        },
        experience: [
            {
                role: 'Senior Frontend Dev',
                company: 'TechCorp',
                start: '2020',
                end: 'Present',
                description: 'Leading the frontend team in migrating legacy apps to Angular 18.'
            },
            {
                role: 'Web Developer',
                company: 'WebSolutions',
                start: '2016',
                end: '2020',
                description: 'Developed e-commerce platforms for various clients.'
            }
        ]
    },
    {
        id: '2',
        firstName: 'Sarah',
        lastName: 'Williams',
        position: 'UI/UX Designer',
        rate: 650,
        imageUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Sarah',
        isAvailable: true,
        skills: ['Figma', 'Sketch', 'CSS', 'React'],
        rating: 4.5,
        reviewCount: 8,
        bio: 'Creative UI/UX Designer focused on user-centered design principles. I love creating intuitive and beautiful interfaces.',
        socialLinks: {
            portfolio: 'https://dribbble.com'
        },
        experience: [
            {
                role: 'Lead Designer',
                company: 'Creative Studio',
                start: '2019',
                end: 'Present',
                description: ' overseeing all design projects and managing a team of 3 designers.'
            }
        ]
    },
    {
        id: '3',
        firstName: 'Michael',
        lastName: 'Chen',
        position: 'DevOps Engineer',
        rate: 900,
        imageUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Michael',
        isAvailable: true,
        skills: ['Docker', 'Kubernetes', 'AWS', 'Python'],
        rating: 5.0,
        reviewCount: 22,
        bio: 'DevOps specialist ensuring 99.99% uptime. I automate everything that can be automated.',
        experience: [
            {
                role: 'DevOps Engineer',
                company: 'CloudNet',
                start: '2018',
                end: 'Present',
                description: 'Managing AWS infrastructure and CI/CD pipelines.'
            }
        ]
    },
    {
        id: '4',
        firstName: 'Emily',
        lastName: 'Davis',
        position: 'Product Manager',
        rate: 1000,
        imageUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Emily',
        isAvailable: true,
        skills: ['Agile', 'JIRA', 'Product Strategy'],
        rating: 4.7,
        reviewCount: 19,
        bio: 'Product Manager with a technical background. I bridge the gap between business requirements and engineering execution.',
        experience: [
            {
                role: 'Product Owner',
                company: 'FinTech Inc',
                start: '2021',
                end: 'Present',
                description: 'Launched 3 successful financial products used by 100k+ users.'
            }
        ]
    },
    {
        id: '5',
        firstName: 'David',
        lastName: 'Miller',
        position: 'Frontend Developer',
        rate: 600,
        imageUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=David',
        isAvailable: true,
        skills: ['React', 'Vue', 'JavaScript'],
        rating: 4.2,
        reviewCount: 5,
        bio: 'Frontend enthusiast who loves trying out new frameworks and libraries.',
        experience: [
            {
                role: 'Junior Developer',
                company: 'StartupHub',
                start: '2022',
                end: 'Present',
                description: 'Building responsive websites using React and Tailwind CSS.'
            }
        ]
    }
];
