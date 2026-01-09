import { Type } from 'class-transformer';
import 'reflect-metadata';

export class BillUser {
    id!: number;
    useremail!: string;
    billtitle!: string;
    value!: string;
    userid!: string;
    billid!: string;

    @Type(() => Date)
    billdate!: Date;

    getId(): number {
        return this.id;
    }
}