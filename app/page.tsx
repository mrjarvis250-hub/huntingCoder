"use client";
import Image from "next/image";
import style from './Home.module.css'

export default function Home() {
  return (
    <div className="container">
    <h1 className={style.heading1}>Hunter Coder</h1>
      <Image className={style.img} src="https://images.pexels.com/photos/4974912/pexels-photo-4974912.jpeg?_gl=1*u92nqu*_ga*MTQ2ODQwMTk1Ni4xNzU5NzY1ODU5*_ga_8JE65Q40S6*czE3NzMwNjYzMDUkbzkkZzEkdDE3NzMwNjcyMjEkajM1JGwwJGgw" width={256} height={140} alt="..." />
      <p>A blog for hunting coders by a hunting coder</p>
      <div className="blogs">
        <div className="blogsItem">
          <h2>How to learn javascript in 2026?</h2>
          <p>Javascript is a programming language used to design logic for the web</p>
        </div>
      </div>
      <style jsx >
        {`
        p{
        padding-top:25px
        }
        `}
      </style>
    </div>
  );
}
