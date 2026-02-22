import { UserDto } from "../dtos/UserDto";
import { UserService } from "../services/UserService";

export class RegisterUserUseCase {
  constructor(private readonly userService: UserService) {}

  public async execute(input: { email: string; name: string }): Promise<UserDto> {
    return this.userService.register(input);
  }
}
