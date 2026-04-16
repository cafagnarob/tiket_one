const footerYear = function () {
  const span = document.getElementById("year")
  span.innerHTML = new Date().getFullYear()
}

const concertsURL = "https://striveschool-api.herokuapp.com/api/agenda"

const getConcerts = function () {
  fetch(concertsURL, {
    // method: 'GET'
    // body:
    // headers:{
    //     Autorization
    // }
  })
    .then((response) => {
      if (response.ok) {
        //   estraiamo il json
        return response.json()
      } else {
        throw new Error("Response NON ok")
      }
    })
    .then((data) => {
      document.getElementById("spinner-section").classList.add("d-none")
      console.log("array di concerti esistenti", data)
      data.forEach((concertObj) => {
        const newCol = document.createElement("div")
        newCol.classList.add("col")
        newCol.innerHTML = `
        <div class="card">
  <img src="https://picsum.photos/200/300" class="card-img-top" alt="picture">
  <div class="card-body">
    <h5 class="card-title">${concertObj.name}</h5>
    <p class="card-text">${concertObj.description}</p>
    <p class="card-text">${concertObj.time}-${concertObj.price} €</p>
    <a href="./details.html?id=${concertObj._id}"  class="btn btn-primary">Vai ai dettagli </a>
    </div>
</div>
        `
        // concertObj._id trova l'id univoco dell'evento, l'ID e generato dal Browser
        const row = document.getElementById("events_row")
        row.appendChild(newCol)
      })
    })
    .catch((error) => {
      console.log("errore nella fetch", error)
    })
}
footerYear()
getConcerts()
