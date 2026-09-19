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
        navigator.geolocation.getCurrentPosition((position) => {
            console.log(position.coords.latitude, position.coords.longitude);
        },
        (error) => {
            console.error(error);
            alert("Unable to retrieve your location");
        }
    )
}
const toggle = () =>{
    setdark((previous) => !previous);
}
const toggleUnit = () =>{
    setunit((previous) => previous === "C" ? "F" : "C");
}
return (
<section className={`w-full border-b transition-all duration-300  ${
    dark ? "border-white/10 bg-[#111315] text-white" : "border-black/10 bg-[#F8F8F8] text-black"
}`}

<div className="mx-auto flex min-h-[72px] w-full max-w-[1440px] itemss-center gap-4 px-4 sm:px-6 lg:px-8">

</div>
</section>
}