// Number Arithmetic 
var a = 10;
document.write("Result:<br>");
document.write("The value of a is: " + a + "<br><br>");
document.write("The value of ++a is: " + (++a) + "<br>");

document.write("Now the value of a is: " + a + "<br><br>");
document.write("The value of a++ is: " + (a++) + "<br>");

document.write("Now the value of a is: " + a + "<br><br>");
document.write("The value of --a is: " + (--a) + "<br>");

document.write("Now the value of a is: " + a + "<br><br>");
document.write("The value of a-- is: " + (a--) + "<br>");
document.write("Now the value of a is: " + a);
document.write("<hr>");

// increment decrement 
var a = 2;
var b = 1;
var result = --a - --b + ++b + b--;
document.write("a is " + a + "<br>");
document.write("b is " + b + "<br>");
document.write("result is " + result);
document.write("<hr>");

// Greet the User 
var userName = prompt("Enter your name");
document.write("Hello " + userName + "! Welcome.");
document.write("<hr>");

// Multiplication Table with Default Value 
var num = prompt("Enter a number", "5");
document.write(num + " x 1 = " + (num * 1) + "<br>");
document.write(num + " x 2 = " + (num * 2) + "<br>");
document.write(num + " x 3 = " + (num * 3) + "<br>");
document.write(num + " x 4 = " + (num * 4) + "<br>");
document.write(num + " x 5 = " + (num * 5) + "<br>");
document.write(num + " x 6 = " + (num * 6) + "<br>");
document.write(num + " x 7 = " + (num * 7) + "<br>");
document.write(num + " x 8 = " + (num * 8) + "<br>");
document.write(num + " x 9 = " + (num * 9) + "<br>");
document.write(num + " x 10 = " + (num * 10));
document.write("<hr>");

// Marks Sheet 


var subject1 = prompt("Enter Subject 1 Name");
var subject2 = prompt("Enter Subject 2 Name");
var subject3 = prompt("Enter Subject 3 Name");
var totalMarks = 100;
var marks1 = +prompt("Enter Marks for " + subject1);
var marks2 = +prompt("Enter Marks for " + subject2);
var marks3 = +prompt("Enter Marks for " + subject3);
var grandTotal = totalMarks * 3;
var obtainedMarks = marks1 + marks2 + marks3;
var percentage = (obtainedMarks *100) / grandTotal;
document.write("<table border='1' cellpadding='10'>");
document.write("<tr>");
document.write("<th>Subject</th>");
document.write("<th>Total Marks</th>");
document.write("<th>Obtained Marks</th>");
document.write("<th>Percentage</th>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>" + subject1 + "</td>");
document.write("<td>100</td>");
document.write("<td>" + marks1 + "</td>");
document.write("<td>" + (marks1 / totalMarks * 100) + "%</td>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>" + subject2 + "</td>");
document.write("<td>100</td>");
document.write("<td>" + marks2 + "</td>");
document.write("<td>" + (marks2 / totalMarks * 100) + "%</td>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>" + subject3 + "</td>");
document.write("<td>100</td>");
document.write("<td>" + marks3 + "</td>");
document.write("<td>" + (marks3 / totalMarks * 100) + "%</td>");
document.write("</tr>");

document.write("<tr>");
document.write("<th></th>");
document.write("<th>" + grandTotal + "</th>");
document.write("<th>" + obtainedMarks + "</th>");
document.write("<th>" + percentage + "%</th>");
document.write("</tr>");
document.write("</table>");

document.write("<hr>");



