/**
 * @return {Generator<number>}
 */

let a = 0;
let b = 1;
let c = 0;
var fibGenerator = function* () {
    yield a;
    yield b;
    while (true) {
        yield c = a + b;
        a = b;
        b = c;
    }
};

const gen = fibGenerator();

console.log(gen.next().value)
console.log(gen.next().value);
console.log(gen.next().value);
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

