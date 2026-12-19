/**
 * @param {string} s
 * @return {number}
 */
var myAtoi = function(s) {
    let i = 0;
    let sign = 1;
    let num = 0;

    while (s[i] === ' ') {
        i++;
    }


    if (s[i] === '+' || s[i] === '-') {
        if (s[i] === '-') {
            sign = -1;
        }
        i++;
    }

    // Extract digits
    while (i < s.length && s[i] >= '0' && s[i] <= '9') {
        let digit = Number(s[i]);

        num = num * 10 + digit;

        
        if (sign * num < -(2 ** 31)) {
            return -(2 ** 31);
        }

        if (sign * num > 2 ** 31 - 1) {
            return 2 ** 31 - 1;
        }

        i++;
    }

    return sign * num;
};
