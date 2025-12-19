// src/entities/Request.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  Unique,
} from "typeorm";
import { Note } from "./Note";
import { User } from "./User";

@Entity({ name: "requests" })
@Unique(["note", "requester"])
export class Request {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Note, (note) => note.requests, { onDelete: "CASCADE" })
  note!: Note;

  @ManyToOne(() => User, (user) => user.requests, { onDelete: "CASCADE" })
  requester!: User;

  @Column({ length: 20 })
  status!: "pending" | "approved" | "declined";

  @CreateDateColumn({ name: "requested_at" })
  requestedAt!: Date;
}
