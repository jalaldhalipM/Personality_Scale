document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("quizForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const formData = new FormData(form);
      let scores = { T: 0, C: 0, M: 0, A: 0 };

      for (let [key, value] of formData.entries()) {
        scores[value]++;
      }

      localStorage.setItem("scores", JSON.stringify(scores));
      window.location.href = "result.html";
    });
  }

  // result page
  if (window.location.pathname.includes("result.html")) {
    const scores = JSON.parse(localStorage.getItem("scores"));
    if (!scores) return;

    const total = Object.values(scores).reduce((a, b) => a + b, 0);
    const percentages = {};
    for (let type in scores) {
      percentages[type] = ((scores[type] / total) * 100).toFixed(1);
    }

    // Find dominant personality
    let dominant = Object.keys(scores).reduce((a, b) =>
      scores[a] > scores[b] ? a : b
    );

    const descriptions = {
      T: "You are adventurous and spontaneous! You love exploring new places, trying new experiences, and living life in the moment. People admire your energy and boldness because you bring excitement wherever you go. You inspire others to step out of their comfort zones and embrace the unknown.",
      C: "You are thoughtful and practical! You value structure, planning, and responsibility in everything you do. People can always rely on you because you’re dependable and steady, often the one who keeps things organized when others feel lost. Your calm and logical nature makes you a trusted friend and problem solver.",
      M: "You are creative and expressive! Your mind is full of fresh ideas, imagination, and positivity that inspire those around you. You see possibilities where others see limits and bring your unique perspective to every situation. People enjoy your vibrant energy and how you make the ordinary feel extraordinary.",
      A: "You are caring and supportive! You naturally make people feel valued, heard, and understood. Your empathy and kindness create a safe and comforting space for others, making you the go-to person for advice and encouragement. People treasure your warmth and the positivity you bring into their lives."
    };

    const labelsMap = {
      T: "Adventurous",
      C: "Practical",
      M: "Creative",
      A: "Caring"
    };

    document.getElementById("personalityText").innerText = descriptions[dominant];

    // Chart.js Pie Chart with Data Labels
    const ctx = document.getElementById("resultChart").getContext("2d");
    new Chart(ctx, {
      type: "pie",
      data: {
        labels: [
          labelsMap["T"],
          labelsMap["C"],
          labelsMap["M"],
          labelsMap["A"]
        ],
        datasets: [{
          data: [
            percentages["T"],
            percentages["C"],
            percentages["M"],
            percentages["A"]
          ],
          backgroundColor: ["#f94144", "#f8961e", "#43aa8b", "#577590"]
        }]
      },
      options: {
        plugins: {
          legend: { display: false },
          datalabels: {
            color: "#fff",
            formatter: (value, ctx) => {
              let label = ctx.chart.data.labels[ctx.dataIndex];
              return `${label} ${value}%`;
            },
            font: { weight: "bold", size: 12 }
          }
        }
      },
      plugins: [ChartDataLabels]
    });
  }
});
