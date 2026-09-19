import {Search , MapPin, Moon , Sun, Navigation, } from "lucide-react";


import { useState } from "react";


function LocationBar() {
    const [location , setlocation] = useState("");
    const [Dark, setdark] = useState(false);
    const [ unit , setunit] = useState("C");

    const handle =(event) =>{
        event.preventDefault();
    const value = event.target.value;
    if(!value){return;}
    setlocation(value);
    }


    const currentLocation = () => {
        if(!navigator.geolocation){
            alert("Geolocation is not supported by your browser");
            return;
        }
        