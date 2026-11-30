//Ques 1 Exe 6 starts here!
document.write("<h3>Answer Q1 EXE 6</h3><br><br>");

var a=+prompt("Enter a number for a");
document.write("Result:<br><br>")
document.write("The  value of a is: " + a + "<br>" );
document.write("..........................................<br><br>");

document.write("The value of ++a is: " + (++a)+ "<br><br>" );
document.write(" Now the value of a is: " +a+ "<br><br>");

document.write("The value of a++ is: " + (a++) + "<br><br>" );
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of --a is: " + (--a) + "<br><br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a-- is: " + (a--) + "<br><br>");
document.write("Now the value of a is: " + a + "<br><br>");


// Ques 2 Exe 6 Starts here!

document.write("<h3>EXE 6 ques 2</h3><br><br>")

var a= 2, b=1;
var result= --a - --b + ++b + b--;

document.write("a is "+ a + "<br><br>");
document.write("b is " + b +"<br><br>");
document.write("result is " + result + "<br><br>");

//Ques 3 Exe 6 Starts here!

var username= prompt("Enter your name");
alert("Welcome to my website " + username);

//Ques 5 Exe 6 Starts here!
document.write("<h3>EXE 6 Ques 5</h3><br><br>");

var number= +prompt("Enter a number for table")|| 5;

document.write(number + " x 1 =  " + number*1 + "<br><br>");
document.write(number + " x 2 =  "  + number*2 + "<br><br>");
document.write(number + " x 3 =  " + number*3 + "<br><br>");
document.write(number + " x 4 =  "  + number*4 + "<br><br>");
document.write(number + " x 5 =  " + number*5 + "<br><br>");
document.write(number + " x 6 =  " + number*6 + "<br><br>");
document.write(number + " x 7 =  " + number*7 + "<br><br>");
document.write(number + " x 8 =  " + number*8 + "<br><br>");
document.write(number + " x 9 =  " + number*9 + "<br><br>");
document.write(number + " x 10 =  " + number*10 + "<br><br>");

//Ques 6 Exe 6 Starts here!

document.write("<h3>EXE 6 Ques 6</h3><br><br>");

var sub1=prompt("Enter first subject name" );
var sub2=prompt("Enter second subject name");
var sub3=prompt("Enter third subject name");

var totalMarks= 100;

var sub1Marks= +prompt("Enter obtained marks for " + sub1 +": ");
var sub2Marks= +prompt("Enter obtained marks for " + sub2 +": ");
var sub3Marks= +prompt("Enter obtained marks for " + sub3 +": ");

var per1= (sub1Marks/totalMarks)*100;
var per2= (sub2Marks/totalMarks)*100;
var per3= (sub3Marks/totalMarks)*100;

var grandTotal= totalMarks*3;
var totalObtained= sub1Marks + sub2Marks + sub3Marks;
var totalPercentage= (totalObtained/grandTotal)*100;

document.write("<table><tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th>" +
               "<tr><td>"+ sub1 + "</td><td>" + totalMarks + "</td><td>" + sub1 + "</td><td>" + per1 +"%"+ "</td></tr>" + 
               "<tr><td>"+ sub2 + "</td><td>" + totalMarks + "</td><td>" + sub2 + "</td><td>" + per2 +"%"+ "</td></tr>" +
               "<tr><td>"+ sub3 + "</td><td>" + totalMarks + "</td><td>" + sub3 + "</td><td>" + per3 +"%"+ "</td></tr>" +
               "<tr><th></th><th>" + grandTotal + "</th><th>" + totalObtained + "</th><th>" + totalPercentage + "</th></tr></table>");

//  ques 1 Exe 9 Starts here!

var city=prompt("Enter the city name").toLowerCase();
if(city=="karachi"){
    alert("Welcome to city of lights");
}

//  ques 2  Starts here!

var gender=prompt("What is your gender?").toLowerCase();

if(gender=="male"){
    alert("Good Morning Sir!");
}else if(gender=="female"){
    alert("Good Morning Ma'am!");

}

//ques 3 Starts here!

var color=prompt("Please Enter Traffic light color").toLowerCase();

if(color=="red"){

    alert("Must Stop");
}else if(color=="yellow"){
    alert("Ready to move");
}else if(color=="green"){

    alert("Move now");
}

// Ques 4 Starts here!

var fuel= +prompt("Enter your car fuel(in litres): ");

if(fuel<0.25){
    alert("Please refill the fuel in you car!");
}

//Ques 5 Starts here!
document.write("<h3>Ques 5</h3>");
//a 
var a = 4;
if (++a === 5) {
    alert("given condition for variable a is true");
} // Given condition is true!
//b
var b = 82;
if (b++ === 83) {
    alert("given condition for variable b is true");
} //given condition is not true!

//c
 var c= 12;
 //c.1
 if(c++=== 13){
    alert("Condition 1 is true");
 } //Condition 1 is not true!

//c.2
 if(c===13){

    alert("Condition 2 is true");
 } //Condition 2 is true!

 //c.3
 if(++c<14){

    alert("Condition 3 is true");
 } //Condition 3 is not true!

 //c.4
 if(c===14){
    alert("Condition 4 is true");
 } //Condition 4 is true!

 document.write("<h4> ques 5 a</h4><br>");
 document.write("Given condition is true!<br>");
 document.write("<h4> ques 5 b</h4><br>");
 document.write("Consition is not true!<br>")
 document.write("<h4> ques 5 c</h4>");
 document.write("Condition 1 is not true!<br><br>");
 document.write("Condition 2 is true!<br><br>");
 document.write("Condition 3 is not true!<br><br>");
 document.write("Condition 4 is true!<br><br>");

 //d
 document.write("<h3>Ques 6");
 var materialCost= 20000;
 var laborCost= 2000;
 var totalCost= materialCost + laborCost;
 if (totalCost==22000){
    alert("Cost equals");
 }
 //Output: Alert will display because 22000==22000 is true

 //e
 if(true){

    alert("True");
 }
 if(false){
    alert(" False");
 } 
 //Output: "True" Alert will be displayed. "False" alert will not display.

 //f
 if("car"<"cat"){

    alert("car is smaller than cat");
 }
 //Output: Alert will be displayed 


document.write("<h3>Ques 6</h3>");
// Ques 6 Starts here!

var sub1Marks_2= +prompt("Enter obtained marks in subject 1");
var sub2Marks_2= +prompt("Enter obtained marks in subject 2");
var sub3Marks_2= +prompt("Enter obtained marks in subject 3");

var totalMarks_2= +prompt("Enter total marks");
var obtainedMarks= sub1Marks_2 + sub2Marks_2 + sub3Marks_2;
var percentage_2= (obtainedMarks/totalMarks_2)*100;

if(percentage_2>=80){
grade="A-one";
remarks="Excellent";
}else if(percentage_2>=70){
    grade="A";
    remarks="Good";
}else if(percentage_2>=60){
    grade="B";
    remarks="You need to improve";
}else{
    grade="Fail";
    remarks="Sorry";
}

document.write("<h2>Marksheet</h2>");
document.write("Total Marks : " + totalMarks_2 +"<br><br>");
document.write("Marks Obtained : " + obtainedMarks + "<br><br>");
document.write("Percentage : "+ percentage_2 +"%" + "<br><br>");
document.write("Grade : "+ grade + "<br><br>");
document.write("Remarks : " + remarks + "<br><br>");

//Ques 7 Starts here!

var secretNumber= 7;
var userGuess=+prompt("Guess the secret number");

if(userGuess==secretNumber){
    alert("Bingo! correct answer.");
}else if(userGuess+1==secretNumber){
    alert("Close enough to the correct answer!");
}

//Ques 8 Starts here!

var choosedNumber=+prompt(" Enter any number")||9;
if(choosedNumber%3==0){
    alert("This number is divisible by 3");
}

//Ques 9 Starts here!

var uservalue=+prompt("Enter any number");

if(uservalue%2==0){
    alert("This is an even number");
}else{
    alert("This is an odd number");
}

//Ques 10 Starts here!

var temp=+prompt("Enter Tempreture!");

if(temp>40){
    alert("It is too hot outside!");
}else if(temp>30){
    alert("The Weather Today is Normal!");
}else if(temp>20){
    alert("Today's weather is cool!");
}else if(temp>10){
    alert("OMG! Today's weather is so Cool.");
}

//Ques 11 Starts here!

var firstNumber=+prompt("Enter the first number");
var secondNumber=+prompt("Enter the second number");
var operator= prompt("Choose the operator(+, -, *, /, %)");

if(operator=="+"){
    alert(firstNumber+secondNumber);
}
if(operator=="-"){
    alert(firstNumber-secondNumber);
}
if(operator=="*"){
    alert(firstNumber*secondNumber);
}
if(operator=="/"){
    alert(firstNumber/secondNumber);
}
if(operator=="%"){
    alert(firstNumber%secondNumber);
}








