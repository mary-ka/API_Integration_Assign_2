var API_KEY = "AIzaSyAvSnmTypM4MX-e4UMHd4G8kq0evR83qe0";
var CHANNEL_ID = "UCZVA3OjFH-KUU25z7UckZ1A";
var allVideos = [];

// get all videos from channel when page loads
function loadVideos() {
    var url = "https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=" + CHANNEL_ID + "&maxResults=50&type=video&key=" + API_KEY;

    fetch(url)
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        allVideos = data.items;
        displayVideos(allVideos);
        document.getElementById("message").innerText = "Loaded " + allVideos.length + " videos";
    })
    .catch(function(error) {
        console.log(error);
        document.getElementById("message").innerText = "Error loading videos";
    });
}

// display videos on page
function displayVideos(videos) {
    var content = document.getElementById("content");
    content.innerHTML = "";

    for (var i = 0; i < videos.length; i++) {
        var title = videos[i].snippet.title;
        var date = videos[i].snippet.publishedAt;
        var thumbnail = videos[i].snippet.thumbnails.medium.url;
        var videoId = videos[i].id.videoId;

        content.innerHTML += "<div class='video-card'>" +
            "<img src='" + thumbnail + "' />" +
            "<h3>" + title + "</h3>" +
            "<p>" + date + "</p>" +
            "<a href='https://www.youtube.com/watch?v=" + videoId + "' target='_blank'>Watch Video</a>" +
            "</div>";
    }
}

// search for video by title
function searchVideo() {
    var input = document.getElementById("searchInput").value;

    if (input == "") {
        displayVideos(allVideos);
        document.getElementById("message").innerText = "Showing all videos";
        return;
    }

    var results = [];

    for (var i = 0; i < allVideos.length; i++) {
        var title = allVideos[i].snippet.title.toLowerCase();
        if (title.includes(input.toLowerCase())) {
            results.push(allVideos[i]);
        }
    }

    if (results.length == 0) {
        document.getElementById("content").innerHTML = "";
        document.getElementById("message").style.color = "red";
        document.getElementById("message").innerText = "No video found with title: " + input;
    } else {
        displayVideos(results);
        document.getElementById("message").style.color = "green";
        document.getElementById("message").innerText = "Found " + results.length + " video(s)";
    }
}

// run when page opens
loadVideos();
document.getElementById("searchBtn").onclick = searchVideo;

