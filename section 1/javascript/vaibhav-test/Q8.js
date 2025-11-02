// (Objects) - Create an object called student with properties: name, rollNo, marks(array of 3 subjects), and city.Add a new property grade to this object.Then log only the keys of the objects.

const student={
     name: "Utkarsh",
     rollNo: 46,
     marks: [65,78,89],
     city: "lko"
}
console.log(student);

student.grade = "A";
console.log(student);
console.log(Object.keys(student));

