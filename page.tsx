import React from 'react'
import './pokoknya.css'
import Link from 'next/link'
export default function page() {
  return (
    <div className='wal'>
        <nav className="navbar">
            <div className='navbarkiri'>
            <p> Beranda </p>
            <p> tentang</p>
            <p> kontak</p>
            <p> karakter</p>
           
            <form action="/search" method="GET">
         <input className='itula' type="text" name="q" placeholder="Search..."/>
    </form>  </div>
    <div className='kotak'>
        <Link href="https://www.youtube.com/watch?v=6pfVRtaxVj8&list=PLPanbgyToztZjAjUzy9kWehesXQY97V1v">
        <p className='tom'> Adalah pokoknya</p>
        </Link>
    
    </div>
    <div className='kotak1'> 
        <Link href="https://github.com/Tezi26/"> <img src="githup.jpg" className="logos"  /></Link>
      
    </div>
       <img src="logoji.png" className="logo" />

            </nav>
        <div className='aturjoo'>
            <h1 className='judul'> GAROU <span className='ha'> ガロウ </span></h1>
            <p> Garou, known as the Hero Hunter, is a former disciple of Bang who turned his back on the traditional idea of justice, believing that society unfairly worships heroes while labeling others as monsters, and driven by this belief he hunts heroes relentlessly, growing stronger through every battle as he pushes past human limits, revealing a conflicted soul that seeks to prove his own version of true justice rather than pure evil.</p>
        </div>
        <img src="goro.png" className="itunya" />







    </div>
  )
}

