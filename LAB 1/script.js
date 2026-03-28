let calendar = document.getElementById("calendar");


calendar.innerHTML = "";

for (let i = 1; i <= 30; i++) {
    let day = document.createElement("div");
    day.classList.add("day");
    day.innerText = i;


    day.addEventListener("click", () => {
        alert("You clicked date " + i);
    });

    calendar.appendChild(day);
}