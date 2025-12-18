// data source
import { AppDataSource } from "../src/data-source";
// entities
import { User } from "../entities/User";
// dtos
import { CreateUserDTO } from "../dtos/createUser.dto";
// bcrypt
import bcrypt from "bcrypt";

export class UserService {
  // gives access to the user table. Private means only within the scope of this class
  private userRepo = AppDataSource.getRepository(User);

  async createUser(data: CreateUserDTO): Promise<User> {
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = this.userRepo.create({
      ...data,
      password_hash: hashedPassword,
    });

    return await this.userRepo.save(user);
  }
}
