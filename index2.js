let score = 0;
let q1 = prompt("Q1: What is 2 + 2?\n1) 3\n2) 4\n3) 5");
switch (q1) {
    case "2":
        score++;
        break;
}
let q2 = prompt("Q2: What is 4 + 4?\n1) 8\n2) 16\n3) 32");
switch (q2) {
    case "1":
        score++;
        break;
}
let q3 = prompt("Q3: What is 8 + 8?\n1) 32\n2) 16\n3) 40");
switch (q3) {
    case "2":
        score++;
        break;
}
let q4 = prompt("Q4: What is 16 + 16?\n1) 16\n2) 32\n3) 48");
switch (q4) {
    case "2":
        score++;
        break;
}
let q5 = prompt("Q5: What is 32 + 32?\n1) 64\n2) 128\n3) 256");
switch (q5) {
    case "1":
        score++;
        break;
}
alert("Your Final Score: " + score + "/5");
