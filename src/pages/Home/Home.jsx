import React from 'react'
import { Link } from 'react-router'

export default function Home() {
  return (
    <div>
      <nav>
        <ul>
            <li>
             <Link to={"/about"} >About</Link>
            </li>
        </ul>
      </nav>
      <h2>
        Home
      </h2>
        </div>
  )
}
