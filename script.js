function likePost(btn){
  let count = btn.getAttribute("data-count") || 0;
  count++;

  btn.setAttribute("data-count", count);
  btn.innerHTML = "❤️ " + count;
}

/* Page Switch */
function showPage(pageId){

   let pages = document.querySelectorAll(".page");

   pages.forEach(function(page){
      page.style.display = "none";
   });

   document.getElementById(pageId).style.display = "block";
   document.getElementById(pageId).style.animation = "fadeIn 0.5s ease";
}

/* Dark Mode */
function toggleDarkMode(){

   document.body.classList.toggle("dark");

   if(document.body.classList.contains("dark")){
      localStorage.setItem("theme","dark");
   }else{
      localStorage.setItem("theme","light");
   }
}

/* Auto Load */
window.onload = function(){

   if(localStorage.getItem("theme") === "dark"){
      document.body.classList.add("dark");
   }

   showPage("home");
};
function addPost(){

  let input = document.getElementById("postInput");
  let image = document.getElementById("postImage");

  let text = input.value.trim();

  if(text === "" && image.files.length === 0){
    alert("Write something or choose image!");
    return;
  }

  let newPost = document.createElement("div");
  newPost.classList.add("post");

  let imageHTML = "";

  if(image.files.length > 0){
    let imgURL = URL.createObjectURL(image.files[0]);
    imageHTML = `<img src="${imgURL}">`;
  }

  newPost.innerHTML = `
    <h3>You</h3>
    <p>${text}</p>
    ${imageHTML}
    <button onclick="likePost(this)">Like</button>
    <button>Comment</button>
    <button>Share</button>
  `;

  document.getElementById("postContainer").prepend(newPost);

  input.value = "";
  image.value = "";
}
window.addEventListener("load", function(){

  setTimeout(function(){
    document.getElementById("loader").style.display = "none";
  }, 2000);

});
function openStory(img,name){
  document.getElementById("storyPopup").style.display="flex";
  document.getElementById("storyView").src = img;
  document.getElementById("storyName").innerText = name;
}

function closeStory(){
  document.getElementById("storyPopup").style.display="none";
}
function openChat(name,status){

  document.getElementById("chatName").innerText = name;
  document.getElementById("chatStatus").innerText = status;

  let messages = "";

  if(name === "Rahul"){
    messages = `
      <div class="msg left">Hey bro 👋<span>10:20 AM</span></div>
      <div class="msg right">Hello 😎<span>10:21 AM</span></div>
    `;
  }

  if(name === "Priya"){
    messages = `
      <div class="msg left">Hi 😊<span>11:10 AM</span></div>
      <div class="msg right">Hello Priya 👋<span>11:11 AM</span></div>
    `;
  }

  if(name === "Amit"){
    messages = `
      <div class="msg left">Project complete hua?<span>12:05 PM</span></div>
      <div class="msg right">Almost done 🔥<span>12:06 PM</span></div>
    `;
  }

  if(name === "Neha"){
    messages = `
      <div class="msg left">See you later 😊<span>1:00 PM</span></div>
      <div class="msg right">Sure 👍<span>1:01 PM</span></div>
    `;
  }

  document.querySelector(".chat-body").innerHTML = messages;

  let users = document.querySelectorAll(".user");
  users.forEach(u => u.classList.remove("active"));

  event.target.classList.add("active");
}
function toggleComment(btn){
  let post = btn.closest(".post");
  let box = post.querySelector(".comment-box");

  if(box.style.display === "block"){
    box.style.display = "none";
  }else{
    box.style.display = "block";
  }
}

function addComment(btn){
  let post = btn.closest(".post");
  let input = post.querySelector(".comment-box input");
  let text = input.value.trim();

  if(text === "") return;

  let comment = document.createElement("div");
  comment.className = "comment";
  comment.innerText = text;

  post.querySelector(".comments").appendChild(comment);

  input.value = "";
}

function sharePost(){
  alert("Post shared successfully 🔥");
}
function toggleComment(btn){
  let post = btn.closest(".post");
  let box = post.querySelector(".comment-box");

  box.style.display = box.style.display === "block" ? "none" : "block";
}

function addComment(btn){
  let post = btn.closest(".post");
  let input = post.querySelector("input");
  let text = input.value.trim();

  if(text === "") return;

  let comment = document.createElement("div");
  comment.className = "comment";
  comment.innerText = text;

  post.querySelector(".comments").appendChild(comment);
  input.value = "";
}

function sharePost(){
  alert("Post shared 🔥");
}
function openChatScreen(name,img){

  document.getElementById("chatList").style.display = "none";
  document.getElementById("chatScreen").style.display = "block";

  document.getElementById("chatName").innerText = name;
  document.getElementById("chatImg").src = img;

  let messages = "";

  if(name === "Rahul"){
    messages = `
      <div class="msg left">Hey bro 👋</div>
      <div class="msg right">Hello 😎</div>
    `;
  }

  if(name === "Priya"){
    messages = `
      <div class="msg left">Nice post 🔥</div>
      <div class="msg right">Thanks 😊</div>
    `;
  }

  if(name === "Amit"){
    messages = `
      <div class="msg left">Project done?</div>
      <div class="msg right">Almost 🔥</div>
    `;
  }

  document.getElementById("chatBody").innerHTML = messages;
}

function backToList(){
  document.getElementById("chatList").style.display = "block";
  document.getElementById("chatScreen").style.display = "none";
}