CREATE TABLE
	IF NOT EXISTS events (
		id SERIAL PRIMARY KEY,
		name VARCHAR(255) NOT NULL,
		total_seats INT NOT NULL
	);

INSERT INTO
	events (name, total_seats)
VALUES
	('Кино', 3),
	('Выступление', 5) ON CONFLICT DO NOTHING;