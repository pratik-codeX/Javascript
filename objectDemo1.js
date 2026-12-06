const candidate = 
{
    "name":"Pratik",
    "id" : 11,
    "Programming":["Java","C++","Python"]
}

candidate.id=21;
candidate.Programming.push("JavaScript");

console.log(candidate.id);
console.log(candidate.Programming);

// we can reassign the value to the object while using reference the object.

candidate =             //TypeError: Assignment to constant variable.
{   
    "name":"Pratiksha"
}

console.log(candidate.name);