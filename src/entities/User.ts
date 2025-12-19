// src/entities/User.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
} from "typeorm";
import { Note } from "./Note";
import { Section } from "./Section";
import { Request } from "./Request";

@Entity({ name: "users" })
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 100, unique: true })
  username!: string;

  @Column({ length: 255, unique: true })
  email!: string;

  @Column("text")
  password_hash!: string;

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;

  @OneToMany(() => Note, (note) => note.createdBy)
  notes!: Note[];

  @OneToMany(() => Section, (section) => section.createdBy)
  sections!: Section[];

  @OneToMany(() => Request, (request) => request.requester)
  requests!: Request[];
}
