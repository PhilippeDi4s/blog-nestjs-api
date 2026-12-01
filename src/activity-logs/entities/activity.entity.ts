import { User } from '../../user/entities/user.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ActionType } from '../enums/action-type.enum';
import { EntityType } from '../enums/entity-type.enum';
import { AnyLogMetadata } from '../types/log-metadata.types';

@Entity('activity_logs')
export class ActivityLog {
  @PrimaryGeneratedColumn('uuid')
  activityLogId!: string;

  @ManyToOne(() => User)
  @Index()
  user!: User;

  @Column({ type: 'uuid', nullable: true })
  @Index()
  affectedUserId!: string | null;

  @ManyToOne(() => User, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'affectedUserId' })
  affectedUser!: User | null;

  @Column({ type: 'enum', enum: EntityType })
  entityType!: EntityType;

  @Column({ type: 'varchar' })
  entityId!: string;

  @Column({ type: 'enum', enum: ActionType })
  action!: ActionType;

  @Column({ type: 'jsonb', nullable: true })
  metadata!: AnyLogMetadata | null;

  @Column({ type: 'text', nullable: true })
  reason!: string | null;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;
}
