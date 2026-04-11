CREATE TABLE `github_projects` (
	`id` int AUTO_INCREMENT NOT NULL,
	`gitHubId` int NOT NULL,
	`name` varchar(255) NOT NULL,
	`description` text,
	`url` varchar(500) NOT NULL,
	`language` varchar(50),
	`stars` int NOT NULL DEFAULT 0,
	`topics` text,
	`gitHubUpdatedAt` timestamp,
	`syncedAt` timestamp NOT NULL DEFAULT (now()),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `github_projects_id` PRIMARY KEY(`id`),
	CONSTRAINT `github_projects_gitHubId_unique` UNIQUE(`gitHubId`)
);
