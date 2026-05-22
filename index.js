const posts = [
    {
        name: "Vincent van Gogh",
        username: "vincey1853",
        location: "Zundert, Netherlands",
        avatar: "images/avatar-vangogh.jpg",
        post: "images/post-vangogh.jpg",
        comment: "just took a few mushrooms lol",
        likes: 21
    },
    {
        name: "Gustave Courbet",
        username: "gus1819",
        location: "Ornans, France",
        avatar: "images/avatar-courbet.jpg",
        post: "images/post-courbet.jpg",
        comment: "i'm feelin a bit stressed tbh",
        likes: 4
    },
    {
        name: "Joseph Ducreux",
        username: "jd1735",
        location: "Paris, France",
        avatar: "images/avatar-ducreux.jpg",
        post: "images/post-ducreux.jpg",
        comment: "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
        likes: 152
    }
]

const postsContainer = document.getElementById("posts-container")
let html = ''
for (let i = 0; i < posts.length; i++) {

    const post = posts[i]

    html += `


        <section class="post">

            <!-- User info -->
            <section class="user-info">
                <img class="avatar" src="${post.avatar}">
                <div>
                    <h1 class="user-full-name">${post.name}</h1>
                    <h2 class="location">${post.location}</h2>
                </div>
            </section>

            <!-- Post image -->
            <section class="post-section">
                <img class="post-image" src="${post.post}">
            </section>

            <!-- Body -->
            <section class="body border ">
                <div class="icons">
                    <img class="heart-icon" src="images/icon-heart.png">
                    <img class="comment-icon" src="images/icon-comment.png">
                    <img class="dm-icon" src="images/icon-dm.png">
                </div>
                <h3 class="like-count">${post.likes} likes</h3>
                <p >
                    <span>${post.username}</span> ${post.comment}
                </p>
            </section>
        </section>
    `
}

postsContainer.innerHTML = html