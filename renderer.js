const btn = document.getElementById("btn");
const image = document.getElementById("image");

btn.addEventListener("click", async () => {
  const randomId = Math.floor(Math.random() * 1000);
  image.src = `https://picsum.photos/500?random=${randomId}`;
});
