"use client"
import { useState } from "react"
import Image from "next/image"
import logo from "@/assets/logo.png"
import "./header.css"

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="logo"> 
        <Image
          src={logo}
          alt="Logo"
          width={220}
          height={60}
        />
        </div>

      <div className="right">
        <button className="menu-btn" onClick={() => setOpen(!open)}>
          ☰
        </button>

      

        {open && (
          <div className="dropdown">
            <a href="#">Contato</a>
            <a href="#">Sobre</a>
            <a href="#">Configurações</a>
          </div>
        )}
      </div>
    </header>
  )
}