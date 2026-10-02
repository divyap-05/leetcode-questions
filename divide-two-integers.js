/**
 * @param {number} dividend
 * @param {number} divisor
 * @return {number}
 */



var divide = function(dividend, divisor) {

    if (dividend === 0)
        return 0;

    if (dividend === -2147483648 && divisor === -1)
        return 2147483647;

    let negative = (dividend < 0) !== (divisor < 0);

    dividend = Math.abs(dividend);
    divisor = Math.abs(divisor);

    let count = 0;

    while (dividend >= divisor) {

        let current = divisor;
        let multiple = 1;

        while (dividend >= current + current) {
            current = current + current;
            multiple = multiple + multiple;
        }

        dividend = dividend - current;
        count = count + multiple;
    }

    if (negative)
        return -count;
    else
        return count;
};
