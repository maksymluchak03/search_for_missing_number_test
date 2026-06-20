function generateArrayWithMissingNumbers(max = 1000, missingCount = 2) {
    const numbers = Array.from({ length: max }, (_, i) => i + 1);

    const missingNumbers = new Set();

    while (missingNumbers.size < missingCount) {
        missingNumbers.add(Math.floor(Math.random() * max) + 1);
    }

    return numbers.filter(num => !missingNumbers.has(num));
}

const ArrayWMN = generateArrayWithMissingNumbers();

// primitive solution
// function findMissingNumbers(arr: number[]) {
//     let leftNumber = arr[0];
//     let rightNumber = arr.length - 1;

//     while (leftNumber <= rightNumber) {
//         const mid = Math.floor((leftNumber + rightNumber) / 2);

//         if (arr[mid] - (mid + 1) >= 1) {
//             rightNumber = mid - 1;
//         } else {
//             leftNumber = mid + 1;
//         }
//     }

//     const firstMissing = leftNumber + 1;

//     leftNumber = 0;
//     rightNumber = arr.length - 1;

//     while (leftNumber <= rightNumber) {
//         const mid = Math.floor((leftNumber + rightNumber) / 2);

//         if (arr[mid] - (mid + 1) >= 2) {
//             rightNumber = mid - 1;
//         } else {
//             leftNumber = mid + 1;
//         }
//     }

//     const secondMissing = leftNumber + 2;

//     return [firstMissing, secondMissing];
// }


// upgrade first solution
function findMissingNumbers(arr) {
    const missedNumbers = []
    const missedNumbersCount = arr[arr.length - 1] - arr[0] - arr.length + 1

    const findMissingNumber = (target) => {
        let leftNumber = arr[0];
        let rightNumber = arr.length - 1;

        while (leftNumber <= rightNumber) {
            const mid = Math.floor((leftNumber + rightNumber) / 2);

            if (arr[mid] - (mid + 1) >= target) {
                rightNumber = mid - 1;
            } else {
                leftNumber = mid + 1;
            }
        }

        return leftNumber + target;
    };

    for (let i = 1; i <= missedNumbersCount; i++) {
        missedNumbers.push(findMissingNumber(i))
    }

    return missedNumbers;
}

const findScipedNumbersResult = findMissingNumbers(ArrayWMN)

console.log(findScipedNumbersResult)