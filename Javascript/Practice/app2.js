const favMovie = "Avatar";
let guess = prompt("Guess my fav movie name");

while((guess != favMovie) && (guess !="quit")){
    guess = prompt("Wrong answer, try again");
}
if(guess == favMovie){
    console.log("Congrats!!");
}
else{
    console.log("you quit!!");
}