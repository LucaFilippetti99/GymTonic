BEGIN TRANSACTION;

DROP TABLE IF EXISTS "users";
DROP TABLE IF EXISTS "quiz";
DROP TABLE IF EXISTS "answers";
DROP TABLE IF EXISTS "dailytraining";
DROP TABLE IF EXISTS "exercises";
DROP TABLE IF EXISTS "questions";
DROP TABLE IF EXISTS "musclegroups";


CREATE TABLE IF NOT EXISTS "users" (
	"id" INTEGER,
	"email" TEXT NOT NULL,
	"name" TEXT NOT NULL,
	"hash" TEXT NOT NULL,
	"salt" TEXT NOT NULL,
	"level" INTEGER NOT NULL,
	PRIMARY KEY ("id" AUTOINCREMENT)
);

CREATE TABLE IF NOT EXISTS "exercises" (
	"idex" INTEGER,
	"link_url" TEXT NOT NULL,
	"idmusclegroup" INTEGER NOT NULL,
	"exname" TEXT NOT NULL,
	"tips" TEXT NOT NULL,
	"toavoid" TEXT NOT NULL,
	PRIMARY KEY ("idex" AUTOINCREMENT),
	FOREIGN KEY ("idmusclegroup") REFERENCES "musclegroups" ("idmusclegroup")
);

CREATE TABLE IF NOT EXISTS "musclegroups" (
	"idmusclegroup" INTEGER,
	"musclegroup" TEXT NOT NULL,
	"numdone" INTEGER NOT NULL,
	PRIMARY KEY ("idmusclegroup" AUTOINCREMENT)
);

CREATE TABLE IF NOT EXISTS "quiz" (
	"idquiz" INTEGER,
	"idmusclegroup" TEXT NOT NULL,
	"unlockat" INTEGER NOT NULL,
	"passed" BIT NOT NULL,
	PRIMARY KEY ("idquiz" AUTOINCREMENT),
	FOREIGN KEY ("idmusclegroup") REFERENCES "musclegroups" ("idmusclegroup")
);

CREATE TABLE IF NOT EXISTS "questions" (
	"idquestion" INTEGER,
	"idquiz" INTEGER NOT NULL,
	"question" TEXT NOT NULL,
	PRIMARY KEY ("idquestion" AUTOINCREMENT)
);

CREATE TABLE IF NOT EXISTS "answers" (
	"idanswer" INTEGER,
	"idquestion" INTEGER NOT NULL,
	"answer" TEXT NOT NULL,
	"correct" BIT NOT NULL,
	PRIMARY KEY ("idanswer" AUTOINCREMENT),
	FOREIGN KEY ("idquestion") REFERENCES "questions" ("idquestion")
);

CREATE TABLE IF NOT EXISTS "dailytraining" (
	"iddaily" INTEGER,
	"idex" INTEGER NOT NULL,
	"done" BIT NOT NULL,
	PRIMARY KEY ("iddaily" AUTOINCREMENT),
	FOREIGN KEY ("idex") REFERENCES "exercises" ("idex")
);

INSERT INTO "users" ("id", "email", "name", "hash", "salt", "level") VALUES
(1, "test1@test.com", "Luca Altobelli", "4ec3ba754ca87898784f0ae542929850b8e00d3b1d3b1270d7005c9c536cdc09fe4c9793b788ecf50ede2f12e73936929a1dac7b84a8c38bbbdd84a39ae3df43","abcgrflkjhbgtfvd", "4");


INSERT INTO "musclegroups" ("idmusclegroup", "musclegroup", "numdone") VALUES 
(1, 'CHEST', 25),
(2, 'QUADRICIPITES', 17),
(3, 'BACK', 30);

INSERT INTO "quiz" ("idquiz", "idmusclegroup", "unlockat", "passed") VALUES 
(1, 1, 20, 0),
(2, 2, 25, 0),
(3, 3, 20, 1);

INSERT INTO "exercises" ("idex", "link_url", "idmusclegroup", "exname", "tips", "toavoid") VALUES 
(1, "link", 1, "Bench press", "tips", "toavoid"),
(2, "link", 1, "Chest fly", "entra?", "toavoid"),
(3, "link", 1, "Diamond push ups", "tips", "nonentra?"),
(4, "link", 1, "High cables", "tips", "toavoid"),
(5, "link", 2, "Barbell squat", "tips", "toavoid"),
(6, "link", 2, "Leg extension", "entra?", "toavoid"),
(7, "link", 2, "Sissy squat", "tips", "nonentra?"),
(8, "link", 2, "Bulgarian split squat", "tips", "toavoid"),
(9, "link", 3, "Pull ups", "tips", "toavoid"),
(10, "link", 3, "Lat machine", "entra?", "toavoid"),
(11, "link", 3, "Barbell rows", "tips", "nonentra?"),
(12, "link", 3, "Shrugs", "tips", "toavoid");

INSERT INTO "dailytraining" ("iddaily", "idex", "done") VALUES 
(1, 2, 1),
(2, 1, 0),
(3, 10, 0),
(4, 11, 0),
(5, 6, 0),
(6, 8, 0);

INSERT INTO "questions" ("idquestion", "idquiz", "question") VALUES 
(1, 1, "chest domanda 1"),
(2, 1, "chest domanda 2"),
(3, 1, "chest domanda 3"),
(4, 1, "chest domanda 4"),
(5, 1, "chest domanda 5"),
(6, 1, "chest domanda 6"),
(7, 1, "chest domanda 7"),
(8, 1, "chest domanda 8"),
(9, 1, "chest domanda 9"),
(10, 1, "chest domanda 10");

INSERT INTO "answers" ("idanswer", "idquestion", "answer", "correct") VALUES 
(1, 1, "chest risposta 1", 0),
(2, 1, "chest risposta 2", 0),
(3, 1, "chest risposta 3", 1),
(4, 1, "chest risposta 4", 0),
(5, 2, "chest risposta 1", 0),
(6, 2, "chest risposta 2", 1),
(7, 2, "chest risposta 3", 0),
(8, 2, "chest risposta 4", 0),
(9, 3, "chest risposta 1", 0),
(10, 3, "chest risposta 2", 0),
(11, 3, "chest risposta 3", 0),
(12, 3, "chest risposta 4", 1),
(13, 4, "chest risposta 1", 0),
(14, 4, "chest risposta 2", 0),
(15, 4, "chest risposta 3", 0),
(16, 4, "chest risposta 4", 1),
(17, 5, "chest risposta 1", 1),
(18, 5, "chest risposta 2", 0),
(19, 5, "chest risposta 3", 0),
(20, 5, "chest risposta 4", 0),
(21, 6, "chest risposta 1", 0),
(22, 6, "chest risposta 2", 0),
(23, 6, "chest risposta 3", 1),
(24, 6, "chest risposta 4", 0),
(25, 7, "chest risposta 1", 0),
(26, 7, "chest risposta 2", 1),
(27, 7, "chest risposta 3", 0),
(28, 7, "chest risposta 4", 0),
(29, 8, "chest risposta 1", 0),
(30, 8, "chest risposta 2", 0),
(31, 8, "chest risposta 3", 0),
(32, 8, "chest risposta 4", 1),
(33, 9, "chest risposta 1", 0),
(34, 9, "chest risposta 2", 0),
(35, 9, "chest risposta 3", 0),
(36, 9, "chest risposta 4", 1),
(37, 10, "chest risposta 1", 1),
(38, 10, "chest risposta 2", 0),
(39, 10, "chest risposta 3", 0),
(40, 10, "chest risposta 4", 0);

COMMIT;

