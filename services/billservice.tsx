import { AddBillResponse } from "@/dtos/addbillresponse";
import { BillToUser } from "@/dtos/billuser";
import { HutangResponse } from "@/dtos/hutangresponse";
import { PayableResponse } from "@/dtos/payableresponse";
import axios from "axios";
import * as SecureStore from 'expo-secure-store';
import { Hutang } from '../models/hutang';
import { Payable } from '../models/payable';

const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_BACKEND_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  async (config) => {
    const token = await SecureStore.getItemAsync('user_token');
    console.log(token);
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

class BillService {
  async getMyReceivable(userid: string): Promise<Payable> {
    const result = await api.get<PayableResponse>(`/userbill/bills/${userid}`);
    return result.data;
  }
  
  async getMyHutang(userid: string): Promise<Hutang> {
    const result = await api.get<HutangResponse>(`/userbill/bills/${userid}`);
    return result.data;
  }

  async addNewBill(billtouser: BillToUser): Promise<AddBillResponse> {
  const result = await api.post<AddBillResponse>('/userbill/bill', billtouser);
  return result.data;
}
}

export default new BillService();