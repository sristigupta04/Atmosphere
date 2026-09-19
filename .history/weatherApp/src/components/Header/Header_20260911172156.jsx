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
                <div className="mx-auto flex h-70 items-center justify-between gap-5 px-4 sm:px-6 lg:px-8">
                    <div className="flex shrink-0 items-center gap-2">
                        <div className="flex h-9 w-9 items-center jusstify-center rounded-lg bg-white/10 text-white">

<span className="text-lg font-bold">WW  </span> 


</div>
<span className="hidden text-xl font-semibold tracking-tight sm:block">Weather App</span>
</div>


<form onSubmit={handle} className="hidden flex-1 justify-center md:flex ">
    <div className="relative w-full max-w-lg">
        <search  size={21} storkeWidth={2} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" />
        <input type="text" value={search} onChange={(e) => setsearch(e.target.value)} placeholder="Search for a city" className="w-full rounded-lg border border-white/10 bg-white/5 py-2 pl-10 pr-3 text-sm text-white placeholder:text-white/50 focus:border-white/20 focus:ring-1 focus:ring-white/20" />
    </div>
</form>


<div className="hidden shrink-0 items-center gap-3 md:flex">
    <button type="button" className="rounded-lg bg-white/5 px-3 py-2 text-sm font-medium text-white hover:bg-white/10">
        <Settings size={21} strokeWidth={2} />
    </button>
</div>



        <button
          type="button"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileMenuOpen((value) => !value)}
          className="ml-auto rounded-lg p-2 text-gray-300 transition hover:bg-white/10 hover:text-white md:hidden"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>





      <div className="border-t border-white/5">
      <div className="mx-auto flex max-w-[1600px] items-center px-4 sm:px-6 lg:px-8">
        <button type="button" aria-label="Discover" className=" mr-5 hidden shrink-0 rounded-lg p-2 text-gray-300 transisition hover:bg-white/10 hover:text-white md:block">
        <Menu size={21} />
          </button>
      </div>
</div>

      )
    }