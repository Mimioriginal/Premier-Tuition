/*function that changes the elements background colour on hover (send button on the contact web page)*/
function onhover() {
    var sendbutton = document.getElementById('submitcontact');
    sendbutton.style.backgroundColor = 'rgb(86, 221, 172)';
}

/*function that changes the elements background colour when the user stops hovering over an element (send button on the contact web page)*/
function offhover() {
    var sendbutton = document.getElementById('submitcontact');
    sendbutton.style.backgroundColor = 'rgba(0, 200, 128, 1)';
}

/*adding event listeners that determine which action will trigger which function, in this case the trigger is on mouse hover over/off an html element and the action will be to change the background colour of said element*/
function myLoadFunction(){
var sendbutton = document.getElementById('submitcontact');
sendbutton.addEventListener('mouseenter', onhover);
sendbutton.addEventListener('mouseleave', offhover);
}

/*making sure that the functions will run when the page has loaded*/
document.addEventListener('DOMContentLoaded',myLoadFunction);
