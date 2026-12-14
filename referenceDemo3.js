const candidate = {
    "name":"Pratik",
    "skills":["Java","Python"]
}

//const anotherCandidate = {...candidate}; // array gets same reference of candidate and another candidate 
                                            // so change in any of will affect other one also

const anotherCandidate = {...candidate,skills : [...candidate.skills]};  //skills array gets spread
                                                                    //array into skills array of another candidate

anotherCandidate.skills.push("CPP");

console.log(candidate.skills); //["Java","Python"]
console.log(anotherCandidate); //['0': 'Java', '1': 'Python',"Java","Python","CPP"]
//console.log(demo);