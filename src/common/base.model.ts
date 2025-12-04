
export abstract class Model {
	table: string;

	public createTable() {
		return this.table.trim();
	}
}
