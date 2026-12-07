/*
Imagine ApplyPilot has a candidate profile. 
We want to update the candidate's skills without modifying the original profile.

Starting code:
const candidate = {
    name: "Pratik",
    skills: ["Java", "Python"],
    education: {
        degree: "MCA"
    }
};

// TODO 1: Create an updated profile
// TODO 2: Add "React" to the updated skills
// TODO 3: Change degree to "M.Tech"
// TODO 4: Print both original and updated profiles

*/

const candidate = {
    name: "Pratik",
    skills: ["Java", "Python"],
    education: {
        degree: "MCA"
    }
};

//Create an updated profile
const updatedCandidate = {...candidate,skills : [...candidate.skills],education:{...candidate.education}};

// TODO 2: Add "React" to the updated skills
updatedCandidate.skills.push("React");

// TODO 3: Change degree to "M.Tech"
updatedCandidate.education.degree = "M.Tech";

console.log("Original Object : ",candidate);
console.log("Updated Object : ",updatedCandidate);