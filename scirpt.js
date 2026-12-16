var aiChatContainer = document.querySelector(".aiChatContainer");
var todoContainer = document.querySelector(".todoContainer");
var notesBodyContainer = document.querySelector(".notesBodyContainer");
var calendarSection = document.querySelector(".calendarSection");
var quizSection = document.querySelector(".quizSection");
var addingNotesBody = document.querySelector(".addingNotesBody");
var navbar = document.querySelector(".navbar");
var settingContainer = document.querySelector(".settingContainer");
var UserSettings = document.querySelector(".UserSettings");
var aboutUs = document.querySelector(".aboutUs");
var addingQuizContainer = document.querySelector(".addingQuizContainer");



function showAiChatNavigation() {
    if (aiChatContainer.style.display === "none" || aiChatContainer.style.display === "" || todoContainer.style.display === "block") {
        aiChatContainer.style.display = "block";
        todoContainer.style.display = "none"; 
        addingQuizContainer.style.display = "none";
    } else {
        aiChatContainer.style.display = "none";
    }
    localStorage.setItem('todoDisplay', todoContainer.style.display);
    localStorage.setItem('aiChatDisplay', aiChatContainer.style.display);
}

function exitAiChatNavigation(){
    aiChatContainer.style.display = "none";
    localStorage.setItem('aiChatDisplay', aiChatContainer.style.display);
}

function showAddQuiz(){
    closeWorkspacePanels();
    addingQuizContainer.style.display = "block";
}
function exitAddQuiz(){
    addingQuizContainer.style.display = "none";
}


function showTodoContainer() {
    const shouldOpen = todoContainer.style.display !== "block";
    closeWorkspacePanels();
    todoContainer.style.display = shouldOpen ? "block" : "none";
    closeWorkspaceSidebarOnMobile();
}

function exitTodoContainer(){
    todoContainer.style.display = "none";
    localStorage.setItem('todoDisplay', todoContainer.style.display); // Fixed localStorage key
}

function showNavigationHeaderContainer(){
    if (window.matchMedia('(max-width: 900px)').matches) {
        navbar.classList.toggle('is-open');
        document.body.classList.toggle('sidebar-open', navbar.classList.contains('is-open'));
    } else {
        document.body.classList.toggle('sidebar-collapsed');
    }
}

function exitNavigationHeaderContainer(){
    if (window.matchMedia('(max-width: 900px)').matches) {
        closeWorkspaceSidebarOnMobile();
    } else {
        document.body.classList.add('sidebar-collapsed');
    }
}

function closeWorkspaceSidebarOnMobile() {
    if (window.matchMedia('(max-width: 900px)').matches) {
        navbar.classList.remove('is-open');
        document.body.classList.remove('sidebar-open');
    }
}

function closeWorkspacePanels() {
    aiChatContainer.style.display = "none";
    todoContainer.style.display = "none";
    addingQuizContainer.style.display = "none";
}

function showCalendarContainer() {
        closeWorkspacePanels();
        closeWorkspaceSidebarOnMobile();
        notesBodyContainer.style.display = "none";
        calendarSection.style.display = "flex"; 
        quizSection.style.display = "none";
        addingNotesBody.style.display = "none"; 
}


function showqQuizContainer() {
    closeWorkspacePanels();
    closeWorkspaceSidebarOnMobile();
    notesBodyContainer.style.display = "none";
    calendarSection.style.display = "none"; 
    quizSection.style.display = "block";
    addingNotesBody.style.display = "none";
    exitQuiz();
}

function showNotesContainer() {
    closeWorkspacePanels();
    closeWorkspaceSidebarOnMobile();
    notesBodyContainer.style.display = "block";
    calendarSection.style.display = "none"; 
    quizSection.style.display = "none"; 
    addingNotesBody.style.display = "none"; 
}
function showSettings(){
    closeWorkspaceSidebarOnMobile();
    closeWorkspacePanels();
    settingContainer.style.display = "flex";
    document.body.classList.remove('sidebar-collapsed');
}
function closeSettings(){
    settingContainer.style.display = "none";
}
function showAboutUs(){
    UserSettings.style.display = "none";
    aboutUs.style.display = "block";
}
function showPersonal(){
    UserSettings.style.display = "block";
    aboutUs.style.display = "none";
}

window.onload = function() {
    // Open the workspace on notes; task and chat panes open only when requested.
    closeWorkspacePanels();
};


function copyEmail() {
    // Select the email address
    var email = "ipoglang@example.com";
    var dummyElement = document.createElement("textarea");
    document.body.appendChild(dummyElement);
    dummyElement.value = email;
    dummyElement.select();
    
    // Copy the email address to the clipboard
    document.execCommand("copy");
    
    // Remove the textarea element
    document.body.removeChild(dummyElement);
    
    // Alert the user
    alert("Email address copied to clipboard: " + email);
    }
    function copyPhoneNo() {
    // Select the email address
    var email = "09562184010";
    var dummyElement = document.createElement("textarea");
    document.body.appendChild(dummyElement);
    dummyElement.value = email;
    dummyElement.select();
    
    // Copy the email address to the clipboard
    document.execCommand("copy");
    
    // Remove the textarea element
    document.body.removeChild(dummyElement);
    
    // Alert the user
    alert("Phone No. copied to clipboard: " + email);
    }
    function exitQuiz() {
        var addingQuizBody = document.querySelector(".addingQuizBody");
        var Quiz = document.querySelector(".Quiz");
        Quiz.style.display = "block";
        addingQuizBody.style.display = "none";
        savedQuiz.innerHTML = '';
        answerQuiz.innerHTML = '';
    }
