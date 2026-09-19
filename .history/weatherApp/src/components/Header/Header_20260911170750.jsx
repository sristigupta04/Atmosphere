import {Menu, Search , Settings ,Sparkles, X}  from 'lucide-react'


import { useState } from 'react';

const [isMenuOpen, setIsMenuOpen] = useState(false);

const navigationItems =[
    "Discover", "weather ", "maps", "Hourly", "Monthly", "AIR quality",
    "Alerts", "History"
]