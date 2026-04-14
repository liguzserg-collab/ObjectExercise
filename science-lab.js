/* Task 1: Compile Participant Details with Shorthand Property Names */
const name = 'Dr. Alice Johnson';
const age = 35;
const studyField = 'Molecular Biology';

const participant = { name, age, studyField };




/* Task 2: Implement a Shorthand Function for Participant Info */
const participantWithMethod = {
  ...participant,
  displayInfo() {
    console.log(`Participant: ${this.name}, Age: ${this.age}, Field of Study: ${this.studyField}`);
  }
};



/* Task 3: Implement a Same Shorthand Arrow Function for Participant Info */
const participantWithArrowFunction = {
  ...participant,
  displayInfo: () => {
    console.log(`Participant: ${this.name}, Age: ${this.age}, Field of Study: ${this.studyField}`);
  }
};



/*
 * `this` does not refer to the object itself, but rather to the surrounding lexical scope.
 * `this.name`, `this.age`, and `this.studyField` will be undefined because the global scope doesn't have these properties.
 * Arrow functions are not suitable as object methods when you need to access object properties via `this`. 
 */



/* Task 4: Using Computed Property Names */
function updateParticipantInfo(obj, propName, propValue) {
  return {
    ...obj,
    [propName]: propValue
  };
}


console.log(participant); // Original participant object
console.log(participantWithMethod); // Participant object with displayInfo method
