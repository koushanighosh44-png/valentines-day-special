const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * 300 - 150;
    const y = Math.random() * 300 - 150;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

yesBtn.addEventListener("click", () => {
    document.body.innerHTML = `
        <div style="
            height:100vh;
            display:flex;
            justify-content:center;
            align-items:center;
            flex-direction:column;
            background:linear-gradient(to right, #ff758c, #ff7eb3);
            color:white;
            font-family:Arial;
            text-align:center;
        ">
            <h1>Yayyy! 😍💖</h1>
            <p>I knew you would say YES 💕</p>
        </div>
    `;
});