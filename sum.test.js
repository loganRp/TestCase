const {substract,sum,fullName,numberData, name} = require('./sum');

// test('adds 1 + 2 to equal 3', () => {
//     expect(sum(1, 2)).toBe(3);
// });

// test('adds -1 + 1 to equal 0', () => {
//     expect(substract(-1, 1)).not.toBe(2);
// });

// test('adds "pintoo" + " Rana" to equal "Pintoo Rana"', () => {
//     expect(fullName("Pintoo", "Rana")).toBe("Pintoo Rana");
// });

// test('adds "pintoo" + " Rana" to equal "Pintoo Rana"', () => {
//     expect(fullName("Pintoo", "Rana")).not.toEqual("PintooRana");
// });

test("Test the number variable",()=>{
    console.log(numberData);
    expect(numberData).not.toBe(11)
})

test("Test the name variable",()=>{
    expect(name).toMatch("Pintoo")
})