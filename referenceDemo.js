const candidate = {
    "name" : "Pratik",
    "Id": 11
}

const anotherCandidate = candidate;

anotherCandidate.name= "Pratiksha";
candidate.name= "Pr";

console.log(anotherCandidate.name);    //Pratiksha

//  candidate -> { name: 'Pratiksha', Id: 11 } <- anotherCandidate

//both reference refers of points to the same object.
// thats why chance in any one will afects other i.e reference assignment.