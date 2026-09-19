import {Menu, Search , Settings ,Sparkles, X}  from 'lucide-react'


import { useState } from 'react';


const navigationItems =[
    "Discover", "weather ", "maps", "Hourly", "Monthly", "AIR quality",
    "Alerts", "History"
]


function Header() {
    const [search, setsearch] = useState("");
    const [menu, setmenu] = useState(false);


    const handle =(event) =>{
        event.preventDefault();
        const value = search.trim();
        if(value){
            return;
        }
        console.log("search value is empty", value);
    }