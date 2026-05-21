import { Observable } from "rxjs";
import { LoginDto } from "../../model/auth/Login.dto";
import { LoginResponseDto } from "../../model/auth/LoginResponse.dto";

export interface IAuthService {

  login(data:LoginDto):Observable<LoginResponseDto>;
  
}
