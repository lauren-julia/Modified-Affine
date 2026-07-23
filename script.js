// Extended modulus size: 95 ASCII characters (index 32 to 126)
const M = 95;
const START_ASCII = 32;

function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}

function modInverse(a, m) {
    a = ((a % m) + m) % m;
    for (let x = 1; x < m; x++) {
        if ((a * x) % m === 1) return x;
    }
    return 1;
}

function processText(isEncrypt) {
    const keyA = parseInt(document.getElementById('keyA').value);
    const keyB = parseInt(document.getElementById('keyB').value);
    const text = document.getElementById('inputText').value;
    const errorElement = document.getElementById('keyAError');

    if (gcd(keyA, M) !== 1) {
        errorElement.style.display = 'block';
        return;
    } else {
        errorElement.style.display = 'none';
    }

    let result = "";
    const a_inv = modInverse(keyA, M);

    for (let i = 0; i < text.length; i++) {
        let code = text.charCodeAt(i);

        if (code >= 32 && code <= 126) {
            let x = code - START_ASCII;
            let positionalShift = i % M;

            if (isEncrypt) {
                // Encryption: E(x) = (a * x + b + position) mod 95
                let y = (keyA * x + keyB + positionalShift) % M;
                if (y < 0) y += M;
                result += String.fromCharCode(y + START_ASCII);
            } else {
                // Decryption: D(y) = a^-1 * (y - b - position) mod 95
                let y = x;
                let unshifted = (y - keyB - positionalShift) % M;
                while (unshifted < 0) unshifted += M;
                let plain = (a_inv * unshifted) % M;
                result += String.fromCharCode(plain + START_ASCII);
            }
        } else {
            result += text.charAt(i);
        }
    }

    document.getElementById('outputText').value = result;
}