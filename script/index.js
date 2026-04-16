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
      console.log("array di concerti esistenti", data)
    })
    .catch((error) => {
      console.log("errore nella fetch", error)
    })
}
footerYear()
getConcerts()
