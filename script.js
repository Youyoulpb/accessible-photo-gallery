function upDate(previewPic) {
  console.log("upDate triggered");
  console.log("alt:", previewPic.alt);
  console.log("src:", previewPic.src);

  const display = document.getElementById("image");
  display.textContent = previewPic.alt;
  display.style.backgroundImage = `url('${previewPic.src}')`;
}

function undo() {
  console.log("undo triggered");

  const display = document.getElementById("image");
  display.style.backgroundImage = "url('')";
  display.textContent = "Hover over or focus on an image below to display here.";
}

function addTabFocus() {
  console.log("addTabFocus triggered");

  const images = document.getElementsByClassName("preview");
  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
  }
}