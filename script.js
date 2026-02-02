document.addEventListener("DOMContentLoaded", () => {
  const sheetURL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTkPxjx5iyzax0G6o8JA9BcpXoNa3B1Hvz5WL3NfNpSu2jd9WoZZwQ8oOiL-smkhTOkTIeuzPI0B_xh/pub?output=csv";
  const className = document.body.dataset.class;
  const container = document.getElementById("schedule");
  
  const loading = document.createElement("p");
  loading.textContent = "Завантаження розкладу...";
  container.appendChild(loading);
  
  fetch(sheetURL)
    .then(res => res.text())
    .then(csv => {
      const rows = csv.split("\n").slice(1);
      const days = {};

      rows.forEach(row => {
        const [cls, day, subject, time, url] = row.split(",");

        if (cls?.trim() !== className) return;

        if (!days[day]) days[day] = [];
        days[day].push({ subject, time, url });
      });

      Object.keys(days).forEach(day => {
        const dayDiv = document.createElement("div");
        dayDiv.className = "day";

        const h2 = document.createElement("h2");
        h2.textContent = day;
        dayDiv.appendChild(h2);

        days[day].forEach(lesson => {
          const lessonDiv = document.createElement("div");
          lessonDiv.className = "lesson";

          lessonDiv.innerHTML = `
            ${lesson.subject}
            <span>${lesson.time}</span>
          `;

          if (lesson.url) {
            const a = document.createElement("a");
            a.href = lesson.url.trim();
            a.textContent = "Онлайн урок";
            a.target = "_blank";
            a.className = "online-link";
            lessonDiv.appendChild(a);
          }

          dayDiv.appendChild(lessonDiv);
        });

        container.appendChild(dayDiv);
      });
	  loading.remove();
    })
	.catch(err => {
      console.error(err);
      loading.textContent = "Помилка завантаження розкладу";
    });
	
});
