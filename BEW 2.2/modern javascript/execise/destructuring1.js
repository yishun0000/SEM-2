const student = {
    id: '101',
    name: 'John Doe',
    courses: ['Math', 'English', 'Science'],
    parents: {
        father: 'Mr. Doe',
        mother: 'Mrs. Doe'
    }
};
//01 answer
const { id, name, courses, parents: {father, mother} } = student
console.log(id)
console.log(name)
console.log(father)
console.log(mother)