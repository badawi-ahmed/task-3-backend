const card = document.getElementById('card')
const form = document.getElementById('form1')
const addressF = document.getElementById('address')

const errorF = document.getElementById('error')
const locationF = document.getElementById('location')
const latitudeF = document.getElementById('latitude')
const longitudeF = document.getElementById('longitude')
const temperatureF = document.getElementById('temperature')

addressF.addEventListener('input', () => {
    locationF.innerText = addressF.value
})

form.addEventListener('submit', (e) => {
    e.preventDefault()
    weatherFun()
    form.reset()
})

let weatherFun = async () => {
    const address = addressF.value.trim()
    if (!address) {
        return
    }

    card.classList.add('loading')
    errorF.innerText = ''

    try {
        const res = await fetch('/weather?address=' + encodeURIComponent(address))
        const data = await res.json()
        console.log(data)

        if (data.error) {
            card.classList.remove('show')
            errorF.innerText = data.error
        }
        else {
            locationF.innerText = data.location
            latitudeF.innerText = Number(data.latitude).toFixed(4)
            longitudeF.innerText = Number(data.longitude).toFixed(4)
            temperatureF.innerText = data.temperature + '°C'
            card.classList.add('show')
        }
    }
    catch (e) {
        console.log(e)
        card.classList.remove('show')
        errorF.innerText = 'Something went wrong, try again'
    }

    card.classList.remove('loading')
}
