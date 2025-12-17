// dotenv
import dotenv from "dotenv";
// TypeORM
import { DataSource } from "typeorm";
// entities
import { Note } from "../entities/Note";
import { Request } from "../entities/Request";
import { Section } from "../entities/Section";
import { User } from "../entities/User";

//required for reading env file
dotenv.config();

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST as string,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER as string,
  password: process.env.DB_PASSWORD as string,
  database: process.env.DB_NAME as string,
  synchronize: false,
  logging: ["query", "error"],
  entities: [Note, Request, Section, User],
});

export const initializeDataSource = async () => {
  try {
    await AppDataSource.initialize();
    console.log("PostgreSQL connected successfully!");
  } catch (error) {
    console.error("Error during PostgreSQL connection", error);
  }
};
