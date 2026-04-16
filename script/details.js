const footerYear = function () {
  const span = document.getElementById("year")
  span.innerHTML = new Date().getFullYear()
}
footerYear()

const concertsURL = "https://striveschool-api.herokuapp.com/api/agenda"

// per recuperare 'id dalla barra degli indirizzi devo
const allParameters = new URLSearchParams(location.search)
const concertId = allParameters.get("id")
console.log("concertId:", concertId)
// estrae il parametro ID (id è un nome assegnato da noi in index js (./details.html?id=${concertObj._id}))

const getDetails = function () {
  fetch(concertsURL + "/" + concertId)
    .then((response) => {
      if (response.ok) {
        return response.json()
      } else {
        throw new Error("Response NON ok")
      }
    })
    .then((details) => {
      console.log("details", details)
      document.getElementById("spinner-section").classList.add("d-none")
      const row = document.getElementById("detail")
      row.innerHTML = `
        <div class="card">
  <img src="https://picsum.photos/200/300" class="card-img-top" alt="picture">
  <div class="card-body">
    <h5 class="card-title">${details.name}</h5>
    <p class="card-text">${details.description}</p>
    <p class="card-text">${details.time}-${details.price} €</p>
    <button class="btn btn-danger" onclick="deleteConcert()">ELIMINA</button>
    </div>
</div>
        `
    })
    .catch((error) => {
      console.log("errore", error)
    })
}

const deleteConcert = function () {
  fetch(concertsURL + "/" + concertId, {
    method: "DELETE",
  })
    .then((response) => {
      if (response.ok) {
        alert("concerto eliminato")
        // location.assign("./index.html")
      } else {
        throw new Error("errore nell'eliminazione")
      }
    })
    .catch((error) => {
      alert("error", error)
    })
}

getDetails()
deleteConcert()
