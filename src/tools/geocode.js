const request = require('request')

const geocode = (address, callback) => {
    const geocodeUrl = "https://api.mapbox.com/search/geocode/v6/forward?q=" + encodeURIComponent(address) + "&access_token=" + process.env.MAPBOX_TOKEN

    request({ url: geocodeUrl, json: true }, (error, response) => {
        if (error) {
            callback('unable to connect geocode service', undefined)
        }
        else if (response.body.message) {
            callback(response.body.message, undefined)
        }
        else if (response.body.features.length == 0) {
            callback('unable to find location', undefined)
        }
        else {
            // coordinates = [longitude, latitude]
            callback(undefined, {
               longitude : response.body.features[0].geometry.coordinates[0],
               latitude : response.body.features[0].geometry.coordinates[1]
            })
        }
    })
}

module.exports = geocode
