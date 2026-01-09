import { Type } from 'class-transformer';
import 'reflect-metadata';

export class User {
    id!: number;
    password!: string;
    fullname!: string;
    email!: string;
    role!: string;

    @Type(() => Date)
    created_at!: Date;

    isactive!: boolean;

    getId(): number {
        return this.id;
    }
}