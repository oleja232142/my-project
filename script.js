const feed = document.getElementById("feed");

function addPost() {
  const text = document.getElementById("postText").value;
  if (text === "") return;

  const post = document.createElement("div");
  post.className = "post";

  post.innerHTML = `
    <div>${text}</div>
    <div class="like" onclick="likePost(this)">❤️ Подобається</div>
  `;

  feed.prepend(post);
  document.getElementById("postText").value = "";
}

function likePost(el) {
  el.textContent = "💖 Ви лайкнули";
}
