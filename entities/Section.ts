// src/entities/Section.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
} from "typeorm";
import { Note } from "./Note";
import { User } from "./User";

@Entity({ name: "sections" })
export class Section {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Note, (note) => note.sections, { onDelete: "CASCADE" })
  note!: Note;

  @Column("text")
  content!: string;

  @ManyToOne(() => User, (user) => user.sections, { onDelete: "CASCADE" })
  createdBy!: User;

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;
}
