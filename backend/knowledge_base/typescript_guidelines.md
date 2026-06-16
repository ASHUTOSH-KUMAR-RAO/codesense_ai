# TypeScript Guidelines

## Always Define Types
Always define explicit types for function parameters and return values.

BAD:
function add(a, b) {
    return a + b;
}

GOOD:
function add(a: number, b: number): number {
    return a + b;
}

## Avoid Using any Type
Using any defeats the purpose of TypeScript. Use unknown or proper types instead.

BAD:
function process(data: any): any {
    return data;
}

GOOD:
function process(data: unknown): string {
    if (typeof data === 'string') {
        return data.toUpperCase();
    }
    throw new Error('Expected string');
}

## Use Interface for Object Types
Use interfaces for object type definitions.

interface User {
    id: number;
    name: string;
    email: string;
    createdAt: Date;
}

## Use Enums for Constants
Use enums for related constants.

enum Status {
    Active = 'ACTIVE',
    Inactive = 'INACTIVE',
    Pending = 'PENDING'
}

## Optional Chaining and Nullish Coalescing
Use optional chaining (?.) and nullish coalescing (??) operators.

const name = user?.profile?.name ?? 'Anonymous';

## Readonly Properties
Use readonly for properties that should not be mutated.

interface Config {
    readonly apiUrl: string;
    readonly timeout: number;
}

## Generic Types
Use generics for reusable type-safe functions.

function getFirst<T>(array: T[]): T | undefined {
    return array[0];
}
