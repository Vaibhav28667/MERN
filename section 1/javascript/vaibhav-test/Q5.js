// (Arrays - Basic Methods) - Starting with array['Red', 'Blue', 'Green']: Add 'Yellow' at the end, add 'Purple' at the beginning, remove 'Blue' using splice, then log the final array.

ar = ['Red','Blue','Green']
ar.push('yellow')
ar.unshift('purple')
console.log(ar);
ar.splice(2,1)
console.log(ar);
