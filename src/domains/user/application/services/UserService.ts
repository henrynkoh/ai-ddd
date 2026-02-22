import { v4 as uuidv4 } from "uuid";
import { UserDto } from "../dtos/UserDto";
import { User } from "../../domain/entities/User";
import { UserRepository } from "../../infrastructure/repositories/UserRepository";

export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  public async register(input: {
    email: string;
    name: string;
  }): Promise<UserDto> {
    const existing = await this.userRepository.findByEmail(input.email);
    if (existing) throw new Error("User already exists");

    const user = User.create({
      id: uuidv4(),
      email: input.email,
      name: input.name,
    });

    await this.userRepository.save(user);

    return {
      id: user.id,
      email: user.email.value,
      name: user.name,
      createdAt: user.createdAt.toISOString(),
    };
  }
}
