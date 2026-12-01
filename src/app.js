
const express = require('express')
const app = express()

const port = process.env.PORT || 3000

const path = require('path')
const publicDirectory = path.join(__dirname, '../public')
app.use(express.static(publicDirectory))


app.set('view engine', 'hbs')

const viewsDirectory = path.join(__dirname, '../Temp1/views')
app.set('views', viewsDirectory)

app.get('/', (req, res) => {
    res.render('index', {
        title: 'Weather App'
    })
})

const geocode = require('./tools/geocode')
const forecast = require('./tools/forecastFile')

app.get('/weather', (req, res) => {
    if (!req.query.address) {
        return res.send({
            error: 'You must provide address'
        })
    }
    geocode(req.query.address, (error, data) => {
        if (error) {
            return res.send({ error })
        }
        forecast(data.latitude, data.longitude, (error, forecastData) => {
            if (error) {
                return res.send({ error })
            }
            res.send({
                location: req.query.address,
                latitude: data.latitude,
                longitude: data.longitude,
                temperature: forecastData.temperature,
                condition: forecastData.condition
            })
        })
    })
})

app.get('*', (req, res) => {
    res.send('404 Page Not Founded')
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
