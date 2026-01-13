import 'reflect-metadata';
import { UserDTO } from './userdto';

export interface BillToUser{
    billtitle: string;
    totalbill: number;
    totaltax: number;
    user: UserDTO;
}