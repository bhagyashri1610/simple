
const planet = document.querySelector(".planet");

document.addEventListener("mousemove", (event) => {
    const x = (window.innerWidth / 2 - event.clientX) / 40;
    const y = (window.innerHeight / 2 - event.clientY) / 40;

    planet.style.marginLeft = `${-x}px`;
    planet.style.marginTop = `${-y}px`;
});
