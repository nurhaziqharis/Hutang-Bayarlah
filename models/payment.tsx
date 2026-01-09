import { Type } from 'class-transformer';
import 'reflect-metadata';

export class Payment {
    id!: number;
    value!: number;;
    paymentstatus!: string;
    userid!: string;
    billuserid!: string;

    @Type(() => Date)
    paymentdate!: Date;


    getId(): number {
        return this.id;
    }
}