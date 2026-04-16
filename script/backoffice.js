const footerYear = function () {
  const span = document.getElementById("year")
  span.innerHTML = new Date().getFullYear()
}
footerYear()
// schema oggetto CONCERTO
// name->string
// description->string
// time->string
// price->number
//
//
//

// {
//   name: "Pupo a S.Siro"
//   discription: "Evento imperdibile"
//   time: "2026-04-16T20:00"
//   price: 100
// }

const concertsURL = "https://striveschool-api.herokuapp.com/api/agenda"

class Concert {
  constructor(_name, _description, _time, _price) {
    this.name = _name
    this.description = _description
    this.time = _time
    this.price = _price
  }
}

const form = document.getElementById("concert-form")
form.addEventListener("submit", function (e) {
  e.preventDefault()
  const nameInput = document.getElementById("name")
  const descriptionInput = document.getElementById("description")
  const timeInput = document.getElementById("time")
  const priceInput = document.getElementById("price")

  const name = nameInput.value
  const description = descriptionInput.value
  const time = timeInput.value
  const price = priceInput.value
  console.log(name, description, time, price)

  const nuovoConcerto = new Concert(name, description, time, price)
  console.log("nuovo concerto", nuovoConcerto)

  fetch(concertsURL, {
    method: "POST", // metodo
    body: JSON.stringify(nuovoConcerto), // corpo è cosa stiamo inviando al server
    headers: {
      "Content-type": "application/json", // informare l'API che il contenuto è un JSON
    },
  })
    .then((response) => {
      if (response.ok) {
        alert("CONCERTO SALVATO")
        form.reset()
      } else {
        throw new Error("il server ha rifiutato il concerto")
      }
    })
    .catch((error) => {
      console.log("salvataggio concerto fallito")
    })
})
