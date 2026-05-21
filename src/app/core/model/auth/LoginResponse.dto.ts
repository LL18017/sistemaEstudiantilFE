import { roleDto } from "./Role.dto";

export interface LoginResponseDto {
  name: string;
  token: string;
  roles: roleDto[];
  refreshToken: string;
}
