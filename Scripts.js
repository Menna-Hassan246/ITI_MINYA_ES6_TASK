//task1
const sum = ((a, b) => {
    const result = a + b;
    alert(result);
    return result;
})(5, 8);
//task2
const arr = [10, 20, 30, 40, 50];
// for...in (iterates over property names/keys)
console.log("for...in:");
for (const index in arr) {
  console.log(`Index: ${index}, Value: ${arr[index]}`);
}
// for...of (iterates over property values)
console.log("for...of:");
for (const value of arr) {
    console.log(`Value: ${value}`);
}
// forEach (array method)
console.log("forEach:");
arr.forEach((value, index) => {
    console.log(`Index: ${index}, Value: ${value}`);
});
//task3
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2];
console.log(combined); // [1, 2, 3, 4, 5, 6]
//task4
class Student {
    constructor(name, university, faculty, finalGrade) {
    this.name = name;
    this.university = university;
    this.faculty = faculty;
    this.finalGrade = finalGrade;
    }

    displayInfo() {
    console.log(`${this.name} is a student in faculty of ${this.faculty} in university ${this.university}`);
    }
}
//task5
const student = new Student( "Menna Hassan","Benha University","Computer Science",3.8);
student.displayInfo();
//task6
// Tip Generator with Realistic Tips
function* tipGenerator() {
  const tips = [
    " Stay hydrated! Drink at least 8 glasses of water daily.",
    " Get 7-8 hours of sleep for optimal cognitive function.",
    "Take a 5-minute movement break every hour if you sit for long.",
    " Practice deep breathing for 2 minutes to reduce stress.",
    " Turn off notifications for focused work sessions.",
    " Add one extra vegetable to every meal this week.",
    "Learn something new for 15 minutes daily.",
    " Get 10 minutes of morning sunlight to regulate your circadian rhythm.",
    " Connect with a friend or family member today.",
    " Write down 3 things you're grateful for before bed."
  ];
  
  let index = 0;
  while (true) {
    yield tips[index];
    index = (index + 1) % tips.length;
  }
}

const tips = tipGenerator();
let intervalId = null;
const tipContainer = document.getElementById('tipContainer');

// Show All Tips
document.getElementById('showAll').addEventListener('click', () => {
  clearInterval(intervalId);
  tipContainer.innerHTML = '';
  tipContainer.classList.add('all-tips');
  
  for (const tip of tipGenerator()) {
    if (tipContainer.children.length >= 10) break;
    const p = document.createElement('p');
    p.textContent = tip;
    tipContainer.appendChild(p);
  }
});

// Start Auto-Cycling
document.getElementById('startInterval').addEventListener('click', () => {
  clearInterval(intervalId);
  tipContainer.classList.remove('all-tips');
  tipContainer.innerHTML = tips.next().value;
  
  intervalId = setInterval(() => {
    tipContainer.innerHTML = tips.next().value;
  }, 3000);
});

// Stop Auto-Cycling
document.getElementById('stopInterval').addEventListener('click', () => {
  clearInterval(intervalId);
});