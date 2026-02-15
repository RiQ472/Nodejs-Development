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
function consolePrint(prt){
console.log(prt)
};

var a= []
a.push(1,2,3)
a.reverse()
var points = [
    {x:0 , y:0},
    {x:1, y:1}
]
points.dist=function(){
    var p1 =this[0]
    var p2 = this[1]
    var a = p2.x-p1.x
    var b = p2.y-p1.y
    consolePrint(a)
    consolePrint(b)
    return Math.sqrt(a*a+b*b);
};
consolePrint(points.dist())

//Control Structure Statements
function factorial(n){
    var product = 1 
    while(n>1){
        product*=n;
        n--;
    }
    return product;
}
consolePrint(factorial(4));
