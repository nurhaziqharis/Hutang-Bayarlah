import { Type } from 'class-transformer';
import 'reflect-metadata';

export class Bill {
    id!: number;
    billtitle!: string;
    totalbill!: string;
    totaltax!: string;

    @Type(() => Date)
    billdate!: Date;

    getId(): number {
        return this.id;
    }
}