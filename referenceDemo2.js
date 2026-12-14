const candidate = {
    "name" : "Pratik",
    "Id": 11
}

const anotherCandidate = {...candidate};    //{...candidate}={name:pratik,id = 11} gets copied 
                                            // into the another reference here the spread operator
                                            //going to put all the properties one by one into reference
anotherCandidate.name= "Pratiksha";

console.log(candidate.name);   //shallow copying does not duplicate nested objects.