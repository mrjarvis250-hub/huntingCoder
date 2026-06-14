import style from '../../Blogpost.module.css'

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  // In the latest Next.js versions, params is a Promise
  const { slug } = await params;
   try {

    const response = await fetch(`http://localhost:3000/api/getblogs?slug=${slug}`,{cache:"no-store"})

    // handle error
    if(!response.ok){
      throw new Error('Failed to fetch');
    }

    const blogs = await response.json()

  return (
    <div className={style.slugs}>
      <h1 className={style.head1}>{blogs.title}</h1>
      <div>
        {blogs.content}
      </div>
    </div>
  );
  } catch (error) {
    console.error("Fetch error:", error);
    return <div className="error">Internal server error</div>;
  }
}