import { UserDTO } from "./userdto";

export interface LoginResponseDTO {
    issuccess: boolean;
    access_token?: string;
    token_type?: string;
    user?: UserDTO;
}