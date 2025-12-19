// src/entities/Note.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  OneToMany,
} from "typeorm";
import { User } from "./User";
import { Section } from "./Section";
import { Request } from "./Request";

@Entity({ name: "notes" })
export class Note {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 255 })
  title!: string;

  @Column("text")
  content!: string;

  @ManyToOne(() => User, (user) => user.notes, { onDelete: "CASCADE" })
  createdBy!: User;

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;

  @OneToMany(() => Section, (section) => section.note)
  sections!: Section[];

  @OneToMany(() => Request, (request) => request.note)
  requests!: Request[];
}
