interface Location {
    name: string,
    latitude: string,
    longitude: string
    admin1: string,
    country: string
}  

interface LastLocation {
    name: string,
    latitude: string
    longitude: string
}

export type { Location, LastLocation };