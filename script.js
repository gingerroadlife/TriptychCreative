    function mainpageFunction() {
        window.location.href = "mainPage.html";
    }


const video = document.getElementById('myVideo');
const hotspot = document.getElementById('mainpageBtn');

// Target coordinates relative to the ACTUAL video picture (0.0 to 1.0)
const target = {
  x: 0.4465,      // 65% from the left edge of the video picture
  y: 0.641,      // 42% from the top edge of the video picture
  width: 0.124,  // 10% of the video picture's width
  height: 0.085  // 12% of the video picture's height
};

function updateHotspotPosition() {
  if (!video.videoWidth || !video.videoHeight) return;

  const boxWidth = video.clientWidth;
  const boxHeight = video.clientHeight;
  const videoRatio = video.videoWidth / video.videoHeight;
  const boxRatio = boxWidth / boxHeight;

  let pictureWidth, pictureHeight, offsetX, offsetY;

  if (boxRatio > videoRatio) {
    // Window is wider than video: black bars appear on the left and right
    pictureHeight = boxHeight;
    pictureWidth = boxHeight * videoRatio;
    offsetX = (boxWidth - pictureWidth) / 2;
    offsetY = 0;
  } else {
    // Window is taller than video: black bars appear on the top and bottom
    pictureWidth = boxWidth;
    pictureHeight = boxWidth / videoRatio;
    offsetX = 0;
    offsetY = (boxHeight - pictureHeight) / 2;
  }

  hotspot.style.left = `${offsetX + pictureWidth * target.x}px`;
  hotspot.style.top = `${offsetY + pictureHeight * target.y}px`;
  hotspot.style.width = `${pictureWidth * target.width}px`;
  hotspot.style.height = `${pictureHeight * target.height}px`;
}

video.addEventListener('loadedmetadata', updateHotspotPosition);
new ResizeObserver(updateHotspotPosition).observe(video);