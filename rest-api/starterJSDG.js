var x; //Can hold any data type
x = 1;                     
x = 0.01;         
x= false;
x= undefined;
x="Hello World!";
t= false;
if (t == true){console.log(x);}
else{console.log("Bankai!!!!!")};

//Object
var book = {
    title: "Warrior Cats",
    fat: false,
};

//Access properties of OBJ
book.title;
book["fat"];
book.genre = "Fiction";

//Arrays and objects can hold other arrays and objects
var bookObjs= [book,book.title="Whale"];
bookObjs[0].title="Only Bones";
bookObjs[0].fat=true;
bookObjs[0].genre="Fiction"
console.log(bookObjs[0]);

var destination={
    street1:[[1,4],[4,3]],
    street2:[[3,6],[4,5]]
}
// Functions are parameterized blocks of code that can be invoked
var y=1
function plus1(x){
    return ++x;
}

console.log(plus1(y))

//Methods


