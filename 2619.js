/**
 * @return {null|boolean|number|string|Array|Object}
 */

let nums = [];

Array.prototype.last = function () {
    if (!this.length) {
        return -1
    } else {
        return this.slice(-1)[0];
    }
};

nums.last();


/**
 * const arr = [1, 2, 3];
 * arr.last(); // 3
 */