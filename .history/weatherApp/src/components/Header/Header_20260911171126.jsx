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
        if(!value){
            return;
        }
        console.log("search value is empty", value);

        return (
            <header className="sticky top-0 z-50 border-b border-white/10 bg-white/50 backdrop-blur-md">
                <div className="mx-auto flex h-[76px] max-w-[1600px] items-center justify-between p-4">
        )
    }