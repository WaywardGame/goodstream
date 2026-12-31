import Define from "../../util/Define";

declare global {
	interface Map<K, V> {
		/** Return the current value or await a default for the missing key without storing it. */
		getOrDefaultAsync<K2 extends K, V2> (key: K2, defaultGenerator: (key: K2) => PromiseLike<V2>, assign?: false): Promise<Awaited<V | V2>>;

		/** Store the resolved default only if the key is still absent when it resolves. */
		getOrDefaultAsync<K2 extends K> (key: K2, defaultGenerator: (key: K2) => PromiseLike<V>, assign: boolean): Promise<Awaited<V>>;
	}
}

Define(Map.prototype, "getOrDefaultAsync", async function (key, defaultGenerator, assign = false) {
	if (this.has(key))
		return this.get(key);

	const value = await defaultGenerator(key);
	if (assign) {
		if (this.has(key))
			return this.get(key);

		this.set(key, value);
	}

	return value;
});
