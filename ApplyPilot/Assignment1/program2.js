/*

How would you modify addSkill() so that:
- The original candidate remains unchanged.
- The returned object contains "React".
- The original skills array is not shared.

Write the function yourself.
*/

const candidate = {
    name: "Pratik",
    skills: ["Java", "Python"],
   
};

function addSkill(profile,skill) 
{

}

const updated = {...candidate,skills:[...candidate.skills,addSkill(candidate,"React")]};

console.log(updated);