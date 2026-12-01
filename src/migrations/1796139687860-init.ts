import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1796139687860 implements MigrationInterface {
    name = 'Init1796139687860'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "activity_logs" DROP CONSTRAINT "FK_activity_logs_affectedUserId_users_id"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_activity_logs_affectedUserId"`);
        await queryRunner.query(`CREATE TABLE "posts" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "title" character varying NOT NULL, "slug" character varying NOT NULL, "content" text NOT NULL, "excerpt" character varying NOT NULL, "published" boolean NOT NULL DEFAULT false, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP WITH TIME ZONE, "coverImageId" uuid, "authorId" uuid, CONSTRAINT "UQ_54ddf9075260407dcfdd7248577" UNIQUE ("slug"), CONSTRAINT "PK_2829ac61eff60fcec60d7274b9e" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "createdAt"`);
        await queryRunner.query(`ALTER TABLE "users" ADD "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "updatedAt"`);
        await queryRunner.query(`ALTER TABLE "users" ADD "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "deletedAt"`);
        await queryRunner.query(`ALTER TABLE "users" ADD "deletedAt" TIMESTAMP WITH TIME ZONE`);
        await queryRunner.query(`ALTER TABLE "activity_logs" DROP COLUMN "createdAt"`);
        await queryRunner.query(`ALTER TABLE "activity_logs" ADD "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "images" DROP COLUMN "createdAt"`);
        await queryRunner.query(`ALTER TABLE "images" ADD "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "images" DROP COLUMN "deletedAt"`);
        await queryRunner.query(`ALTER TABLE "images" ADD "deletedAt" TIMESTAMP WITH TIME ZONE`);
        await queryRunner.query(`CREATE INDEX "IDX_597e6df96098895bf19d4b5ea4" ON "activity_logs"  ("userId") `);
        await queryRunner.query(`CREATE INDEX "IDX_fed6aa1a6f8abb93223e5571d7" ON "activity_logs"  ("affectedUserId") `);
        await queryRunner.query(`ALTER TABLE "activity_logs" ADD CONSTRAINT "FK_fed6aa1a6f8abb93223e5571d74" FOREIGN KEY ("affectedUserId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "posts" ADD CONSTRAINT "FK_ea9de9c79d0aa183d8361cc0f0e" FOREIGN KEY ("coverImageId") REFERENCES "images"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "posts" ADD CONSTRAINT "FK_c5a322ad12a7bf95460c958e80e" FOREIGN KEY ("authorId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "posts" DROP CONSTRAINT "FK_c5a322ad12a7bf95460c958e80e"`);
        await queryRunner.query(`ALTER TABLE "posts" DROP CONSTRAINT "FK_ea9de9c79d0aa183d8361cc0f0e"`);
        await queryRunner.query(`ALTER TABLE "activity_logs" DROP CONSTRAINT "FK_fed6aa1a6f8abb93223e5571d74"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_fed6aa1a6f8abb93223e5571d7"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_597e6df96098895bf19d4b5ea4"`);
        await queryRunner.query(`ALTER TABLE "images" DROP COLUMN "deletedAt"`);
        await queryRunner.query(`ALTER TABLE "images" ADD "deletedAt" TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE "images" DROP COLUMN "createdAt"`);
        await queryRunner.query(`ALTER TABLE "images" ADD "createdAt" TIMESTAMP NOT NULL DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "activity_logs" DROP COLUMN "createdAt"`);
        await queryRunner.query(`ALTER TABLE "activity_logs" ADD "createdAt" TIMESTAMP NOT NULL DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "deletedAt"`);
        await queryRunner.query(`ALTER TABLE "users" ADD "deletedAt" TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "updatedAt"`);
        await queryRunner.query(`ALTER TABLE "users" ADD "updatedAt" TIMESTAMP NOT NULL DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "createdAt"`);
        await queryRunner.query(`ALTER TABLE "users" ADD "createdAt" TIMESTAMP NOT NULL DEFAULT now()`);
        await queryRunner.query(`DROP TABLE "posts"`);
        await queryRunner.query(`CREATE INDEX "IDX_activity_logs_affectedUserId" ON "activity_logs" USING btree ("affectedUserId") `);
        await queryRunner.query(`ALTER TABLE "activity_logs" ADD CONSTRAINT "FK_activity_logs_affectedUserId_users_id" FOREIGN KEY ("affectedUserId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
    }

}
