import { Pool } from 'pg';

export interface IPostgreSQL {
	pool: Pool;
	connect: () => Promise<void>;
}
