import { Request, Response } from "express";
import { UserService } from "../services/user.service";

const userService = new UserService();

export const registerUser = async (req: Request, res: Response) => {
  const { username, password, email } = req.body;

  const newUser = await userService.createUser({
    username,
    password,
    email,
  });

  res.status(201).json({ id: newUser.id, email: newUser.email });
};
