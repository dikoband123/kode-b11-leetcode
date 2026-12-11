/**
 * @return {Generator<number>}
 */
var fibGenerator = function* () {
    yield 0;
    yield 1;
    yield 1;
    yield 2;
    yield 3;
};

const gen = fibGenerator();

console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);

/**
 * const gen = fibGenerator();
 * gen.next().value; // 0
 * gen.next().value; // 1
 */

