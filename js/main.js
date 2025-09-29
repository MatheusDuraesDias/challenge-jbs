document.addEventListener("DOMContentLoaded", () => {
    fetch("./components/header.html")
      .then(res => res.text())
      .then(data => {
        document.getElementById("header").innerHTML = data;
      });
  
    const ctx1 = document.getElementById("chart1");
    if (ctx1) {
      new Chart(ctx1, {
        type: "bar",
        data: {
          labels: ["Jan", "Fev", "Mar"],
          datasets: [{
            label: "Vendas",
            data: [50000, 60000, 40000],
            backgroundColor: "rgba(54, 162, 235, 0.6)"
          }]
        }
      });
    }
  
    const ctx2 = document.getElementById("chart2");
    if (ctx2) {
      new Chart(ctx2, {
        type: "line",
        data: {
          labels: ["Semana 1", "Semana 2", "Semana 3"],
          datasets: [{
            label: "Roberto Gonçalves",
            data: [20, 40, 40],
            borderColor: "rgba(255, 99, 132, 1)",
            fill: false
          }]
        }
      });
    }
  });
  