// Chapter 17,18,19,20

// answer 1

// let array=[[],[],[]]
// console.log(array);

// Answer 2

let array = [[0,1,2,3],[1,0,1,2],[2,1,0,1]];
 console.log(array);

// Answer 3

document.writeln("<h3>Answer 3")
for(i=1; i<11; i++) {
    document.writeln("<h3>",i)
    
}

// Answer 4

document.writeln(" <h1>Answer 4");
let tablenum =prompt("Enter a table number")
tablelength = prompt("Enter a length")
document.writeln("<h2>Mutiplication table of ", "",tablenum,"","length","",tablelength);
for (i = 1; i <= tablelength; i++) {
    document.writeln("<h3>",tablenum,"", "x","",i,"", "=","",tablenum*i);
}

//Answer 5

let fruits=["apple","banana","mango","orange","strawbery"];
document.writeln("<h1>Answer 5"); 
for(i=0;i<fruits.length;i++){
document.writeln("<h3>Element at index"," ",i," " ,"is"," ",fruits[i]); 
}

// Aznswer 6

document.writeln("<h1>Answer 6")

document.writeln("<h3>Counting")
for (i=1; i<16 ;i++) {
    document.writeln("<h4>",i);
}

document.writeln("<h3>Reverse Counting")
for (i=10; i > 0; i--) {
    document.writeln("<h4>",i);
}

document.writeln("<h3> Even number")
for (i=0; i<=10 ; i++) {
    document.writeln("<h4>",i*2)
}

// document.writeln("<h3>odd")
// for (i=1; i<11; i++) {
//     document.writeln("<h4>",i*1);
// }

document.writeln("<h3>series")
for (i=2 ; i <=10; i++) {
        document.writeln("<h4>",i*2,"k")
}

// Answer 7

document.writeln("<h1>Answer 7")
let bakery = ["cake","apple pie","cookie","chips","patties",]
userchoice = prompt("Welcome to star bakery What do you want to order sir/ma'am?")
for (i=0; i<bakery.length; i++) {
    if (userchoice==bakery[i]) {
        document.writeln("<h3>",userchoice," is"," ","<b>Available</b> at index"," ", i," ", "in our bakery","</h3>")
    }
    else {
        document.writeln("<h3>we are sorry.","",userchoice," ","is <b>not available</b> in our bakery","</h3>");
    }
}



//Answer 8

let A=[24,91,78,53,12];
let max=A[0];
document.writeln("<h1>Answer 8");
for(i=0;i<A.length;i++){
   if(A[i]>max){
      max=A[i];
   }
}
  document.writeln("<h3>The Largest Number is:"," ",max);

//Answer 9

let B=[24,91,78,53,12];
let min=B[0];
document.writeln("<h1>Answer 9");
for(i=0;i<B.length;i++){
   if(B[i]<min){
      min=B[i];
   }
}
  document.writeln("<h3>The Smallest Number is:"," ",min);    

//Answer 10
for(i=1;i<=20;i++){
   console.log(i*5)
}
        


