import style from '../Blogs.module.css'
import Link from 'next/link'
const blogs = async () => {
  try {

    const response = await fetch('http://localhost:3000/api/blogs',{cache:"no-store"})

    // handle error
    if(!response.ok){
      throw new Error('Failed to fetch');
    }

    const blogs = await response.json()
    return (
      <div className={style.blogs}>
        <h1 className={style.heading1}>Latest Blogs</h1>
        {/* loop through an array to render each item */}
        {blogs.length === 0 ? (
        <p>No blogs found</p>
      ) : (
        blogs.map((item: any, index: number) => (
          <div  key={index} >
            <Link className={style.link} href={`/blogs/${item.slug}`}>
            <h2 className={style.heading2}>{item.title}</h2></Link>
            <p>{item.content.substr(0,250)}...</p>
            <p>
              <strong>Author:</strong> {item.author}
            </p>
            <p>
              <small>{item.date}</small>
            </p>
          </div>
        ))
      )}
      </div>
    )
  } catch (error) {
    console.error("Fetch error:", error);
    return <div className="error">Internal server error</div>;
  }
}

export default blogs
