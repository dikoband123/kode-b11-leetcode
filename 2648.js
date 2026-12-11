/**
 * @return {Generator<number>}
 */

var fibGenerator = function* () {
    let a = 0;
    let b = 1;
    let c = 0;
    yield a;
    yield b;
    while (true) {
        yield c = a + b;
        a = b;
        b = c;
    }
};

const gen = fibGenerator();

console.log(gen.next().value);

/**
 * const gen = fibGenerator();
 * gen.next().value; // 0
 * gen.next().value; // 1
 */

