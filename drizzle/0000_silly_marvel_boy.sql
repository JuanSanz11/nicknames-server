CREATE TABLE "nicknames" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"nicknames" varchar(255) NOT NULL
);
