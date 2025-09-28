function findOddEven(...numbers) {
    let odd = [];
    let even = [];

    numbers.forEach(num => {
        if (num % 2 === 0) {
            even.push(num);
        } else {
            odd.push(num);
        }
    });

    console.log("Tək ədədlər:", odd);
    console.log("Cüt ədədlər:", even);
}

// Sınaq
findOddEven(14, 20, 35, 40, 57, 60, 100);

function sumDivisibleBy4And5(arr) {
    let sum = 0;
    arr.forEach(num => {
        if (num % 4 === 0 && num % 5 === 0) {
            sum += num;
        }
    });
    console.log("4 və 5-ə bölünənlərin cəmi:", sum);
}

// Sınaq
sumDivisibleBy4And5([14, 20, 35, 40, 57, 60, 100]);

function countCharacter(sentence, char) {
    let count = 0;
    for (let i = 0; i < sentence.length; i++) {
        if (sentence[i] === char) {
            count++;
        }
    }
    console.log(`"${char}" simvolunun sayi:`, count);
}

// Sınaq
countCharacter("Saaalam düanaya necəsən?", "a");
