// console.log(" hello kaise Ho Saare Bhai AAp Log KAise Ho bhai");


// let n = 10;
// console.log(` hello kaise Ho ${n}  saare`);

// let n = 10; 
// console.log(n, typeof(n));

// console.log(`
//     Jodhpur
//     India 
//     Pakistan
//     Srilanka
    
// //     `)
//  let name  = prompt "belal"
// consol


//  for (let i=1; i<6; i++){
//     console.log(i);
//  }

// let str = "manish kumar"
// for ( let i=0; i<str.length;  i++){
//     console.log(str[i]);
// }

// for (let i=1; 1<10; i++){
//     console.log("welcome Kaise Ho saare Aap Log");
// }

// for (let i=1; i<10; i++){
//     console.log(" hello kaise Ho saare Aap log Bha");
// }
// console.log(i);

// for ( let i=1; i<100; i++){
//     if(i%2==0){
//         console.log(i);
//     }
// }

// while Loop Start here 



// let s = 1; 
// while (s<10){
//     console.log(" kaise Ho saare Aap Log Bhai");
//     s++
// }

// let fields = ["name", "", "email"];
// let i = 0;

// while (i < fields.length) {
//   if (fields[i] === "") {
//     console.log("Please fill all fields");
//     break;
//   }
//   i++;
// }


// do while Code KAise Chalta Hai Ye Mai   aaap Ko Batata Hu cide Kr Ke 
//    let   s = 10;

//    do{
//     console.log(s);
//    }
//    while(s<10);
// //// syntex of do while code   ok start here do while code here 

// do {
//   // code to execute
// } while (condition);

// let correctPassword = "1234";
// let userPassword;

// do {
//   console.log("Enter Password");
//   userPassword = "1234"; // assume user input
// } while (userPassword !== correctPassword);

// console.log("Login Successful");
//// loop ka challenge question sab hai usko karna hia bhai okk 
//  question 1 
//  print all even number  for 0 to 100; 

//  for( let i=0; i<=100; i++){
//     if (i % 2 ===0){
//         console.log(i);
//     }
//     }
//  print all event number  0 to 200;


//  for (let i =0; i <200; i++){
//     if(i %2 ===0){
//         console.log(i);
//     }
//  }
//  print all od number  0 to 300; 

//  for (let i=0; i<300; i++){
//     if (i%2 ===1){
//         console.log(i);
//     }
//  }



//  Bhai Belal  21 Tarik Hai Aaj kam se kam tujhe  70  se 80 code likhna Hai Sone Se Pahel Bhai  warna mat Sona Bhai Okk na Bhai Soan  Hai To ye kaam Kr ke Hi Sona Bjai Ok 
 // function Start here 

//  setTimeout (()=>{
//     alert("please login again bro")
//  }, 5000);


///// String  Start here Bro  Ok 


// What Is String 

// String is pice of text 

// It can be  word number letter empty is All are String 

//  we write string in  double quetes  ""

//  you can use string in "" double qutes Single '' and template litrel ``

// let str1 = "belal"
// let str2 = ' karan'
// let str3 = ` ram natrayan varma jo harami tha bhai ek baar`
// console.log(str1);
// console.log(str2);
// console.log(str3);

// let kalwa = "lalaal" + 23 + " sala Ka BAchha";
// let salwa =  "ranwa" + kalwa

// console.log (salwa);


// let firstName = "mehraj";
// let secondName  = "Imran";
//  let thirdName = "piyushdehati";

//  let fullName = firstName  + " " + secondName + thirdName;
// console.log(fullName);
// console.log(`my name is + ${fullName}`);

// let fullName2 =  `${firstName} ${secondName} ${thirdName}`
//   console.log(fullName2);

// let a = 10; 
// let b = 20 ; 
// let c = 30; 

// let str = `Number1 ${a} = Number2 ${b} = Number3 ${c}`
// console.log(str)

// string construction using string 



// let str4 = new String("manas")
// console.log(str4);

//string positioning 

// let str = "hello manav";
// console.log(str[1]);



// *********** string are immutable ******** matlab ham string ko change nhi kar sakte hai 

// let str4 = " hello belal kaise ho  aap";

// console.log(str[4]);

// str4[6] = "p";
// console.log(str4);


//************************************************  string properties   *********************************************
//string properties is  
//String.length



//****************************************************8String  method    **************************************************


//


// Array Start Here Bro 


// An Array is List that Store multiple value in  one Place 

//--  array is special types Of Object 




// array is  basically use for two method litteral method and  Construction Method 

// Literal method is 

// let studentname = ["belal",  "kalua", " danish", " imran", "faixan"]
// let rollNumber = [2, 4, 5, 6, 7, 8, 9,]
// let stuNumber = ["belal", "kalua", 3, 5,]// ham array ke ander number and String Bhi daal Sake Hai  bjai Ok 

// let inArrray = ["belal", 9, "saaluu", [2, 4, 5, 6,]]  // ham array ke ander bhin array daal sakte hai 

// console.log(studentname);

// console.log(rollNumber);
// console.log(stuNumber);
// console.log(inArrray);
// console.log(typeof rollNumber);

///*********
    // we can  change Orin=gnal Array 

    // let employeeName = ["raman", " radha",  " kiran", "Sonam"]
    // console.log (employeeName);
    //   employeeName[3]="kartik";
    //  console.log (employeeName);

// construction method is 

// let arr = new name = ("belal", " klllu"," salu", "naalu");
// console.log(arr);

////////////////// ARRAY METHOD \\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\

//push method   ===== element last me jodta hai 


// let classNumber = [99, 88, 222, 44,];
// console.log (classNumber);
// classNumber.push(876);
// console.log(classNumber);

// //pop  method 
//  ///pop ()  element last se delete karta  hai 
// classNumber.pop();
// console.log(classNumber);


/// and third method is Shift  and unshipt  method 
// shift
// let number = [22, 33,34,56, 67,88];
// console.log(number);
// number.shift(22);
// console.log(number);

// //unshift
// number.unshift();


//  let arr = [22, 66, 44, 87, 65,];
// for(let elme of arr){
//     console.log(elme);
// }  for loop me kaise  use karte hai wo bata raha hai 


//let arr = [22, 34, 56, 78, 89];
// // console.log(arr);
// //  let newarr = arr.slice(1, 3);
// //  console.log(newarr);
//  let newarr2 = arr.splice(1,2);
//  console.log(newarr2);

// concat method 

// let arr2 = [22, 52, 34, 12, 56]
// let arr3 = [44, 12, 34, 12, "geeta"]

// // let newArr = arr.concat(arr2, arr3);
// // console.log(arr);
// // console.log(newArr);

// let newArr2 = [...arr, ...arr2, ...arr3]
// console.log(newArr2);
//

//
//json method 

//  let arr = ["bananna", "lichi","orange", "coconut"]
//   let fruit = arr.join();
//  console.log(arr);
// console.log(fruit);

// let  bag = ["schoolbag", "collegebag", "Tutionbag"]
//  let store = bag.join()

//  console.log(store);


//   let chr = [1, "b", "c","d","e"]

//   let sep = chr.join("");
//   console.log(sep);
//   console.log(typeof sep);

//   let sep2 = chr.includes("l");
//   console.log(sep2);
// let skills = ["HTML", "CSS", "JS"];

// document.getElementById("skills").innerText =
//   skills.toString();
//

//toString Method

// let fruits = ["banana", "kela", "litchi"]
// let maan = fruits.toString();


//indexOf method
// console.log(maan);
// let nan = (fruits.indexOf("kela"))
// console.log(nan);


// let rev = fruits.reverse()
// console.log(rev);

///////////////////////////////////////////////Object Start Here ????????////////////////////////

////////////// Syntax 
//  let san = {
//     name: "belal",
//     age: 43,
//     mob: 9693242017
//     ,                                this IS Object Syntex Ok 

//     home: "Dighiyar",
    

//  }
//  console.log(san);


//   How to find Object value  

 //e find object value . notaion and bracket [] notaion
    ///// dot notation //////
  // let  student ={
  //   name:  "belal",
  //   class: 6,
  //   age : 34,
  //   home : "dighiyar",
  //   phone: 9693242017,
  //   sex: "male",


  // }

  // console.log(student.name);
  // console.log(student.sex);
  // console.log(student.home);




  ////////////
  // let police ={
  //   name2: "danish qazzfi",
  //   age: 55, 
  //   sex: "male",

  // }

  // // console.log(police["age"]);


  // //// object behaviour and method 

  //  let  mehraj ={
  //   fatherName:" sabbir bhai",
  //   age: 45,
  //   work: "thikedaar",
  //   data: function(){
  //     console.log("mehraj is chutiya");
  //     return 1;


  //   }
  // }
  // console.log(mehraj);
  // console.log(mehraj.age);
  // console.log(mehraj.data());

  //// how to make object with construction method Ok 


  //we make a Object using two method first is onstruction and second is Literal Method   
  //// but we mostly us literal method 


  // construcion method 

  // let  obj1 = new Object({
  //   name: "manas",
  // })
  // console.log(obj1);


  // object is mutable 

//   let copy= {
//     price: 500,
//     copyName: "notebook",
//     totalpage: 500,


//   }
//   copy.price = 800,
// copy.copyName ="dekha hua",
// delete copy.price
//   console.log(copy)
///

/////
//this keyword use in Object 

// let tempo = {
//   name: "Alto",
//   price: 500,
//   greet: function(){
//     console.log(`my auto name is ${this.name}`);
//   }
// }

// tempo.greet();











 



