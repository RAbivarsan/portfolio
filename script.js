document.addEventListener('DOMContentLoaded', () => {
  const element = document.getElementById("welcome");
  const text = "Welcome to My Portfolio";
  let index = 0;

  function typeWriter() {
    if (element && index < text.length) {
      element.innerHTML += text.charAt(index);
      index++;
      setTimeout(typeWriter, 100);
    }
  }

  typeWriter();
});