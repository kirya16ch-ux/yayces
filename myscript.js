
var button = document.getElementById('myButton');
var logo = document.getElementById('headerlogo');
var modal = document.getElementById('myModal');
var close = document.getElementById('myClose');
var content = document.getElementById('MyContent')

function opacity1() {
    content.style.opacity = "1";
}
button.onclick = function() {
    modal.style.display = "block";
    setTimeout(opacity1, 100);
}
function none() {
    modal.style.display = "none";
}
close.onclick = function () {
    content.style.opasity = "0";
    setTimeout(none, 1000);
}


