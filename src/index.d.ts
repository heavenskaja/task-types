// src/index.d.ts

interface User {
    name: string;
    age: number;
    gender: 'male' | 'female';
}

interface Employee extends User {
    company: string;
}

type Person = User | Employee;

export function getPersons(): Person[];

export function personToString(person: Person): string;
