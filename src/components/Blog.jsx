
const BLOG_POSTS = [
  {
    id: 1,
    category: "DESIGN",
    date: "Dec 10, 2024",
    readTime: "6 min read",
    title: "The Future of Web Design",
    description:
      "Exploring upcoming trends in web design and how they shape user experiences.",
    image: "/images/blog1.png",
    featured: true,
    link: "#blog-1",
  },
  {
    id: 2,
    category: "DEVELOPMENT",
    date: "Dec 10, 2024",
    readTime: "8 min read",
    title: "Building Scalable React Applications",
    description:
      "Best practices for structuring large-scale React applications with performance in mind.",
    image: "/images/blog2im.jpg",
    featured: false,
    link: "#blog-2",
  },
  {
    id: 3,
    category: "DESIGN",
    date: "Dec 5, 2024",
    readTime: "8 min read",
    title: "Accessibility in Modern Web Design",
    description:
      "Creating inclusive digital experiences that work for everyone, with practical tips.",
    image: "/images/blog4pro.png",
    featured: false,
    link: "#blog-3",
  },
];

export default function Blog() {
  return (
    <section className="blog-section" id="blog">
      <style>{`
        .blog-section {
          width: 100%;
          background-color: #161f2c;
          color: #ffffff;
          padding: 70px 40px;
          font-family: "Poppins", sans-serif;
        }
        .blog-inner {
          max-width: 1200px;
          margin: 0 auto;
        }
        .blog-header {
          text-align: center;
          margin-bottom: 50px;
        }
        .blog-subtitle {
          font-size: 12px;
          letter-spacing: 3.5px;
          text-transform: uppercase;
          color: #cbd5e1;
          font-weight: 400;
          margin-bottom: 6px;
        }
        .blog-title {
          font-size: 38px;
          font-weight: 700;
          color: #2c7cf6;
          letter-spacing: 0.5px;
          margin: 0;
        }
        .blog-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
          margin-bottom: 48px;
        }
        .blog-card {
          background-color: #111827;
          border-radius: 10px;
          overflow: hidden;
          border: 1.5px solid transparent;
          display: flex;
          flex-direction: column;
          transition: border-color 0.25s ease, transform 0.25s ease;
        }
        .blog-card.featured,
        .blog-card:hover {
          border-color: #2563eb;
        }
        .blog-card:hover {
          transform: translateY(-4px);
        }
        .blog-image-wrap {
          width: 100%;
          height: 175px;
          overflow: hidden;
          background-color: #0b111a;
        }
        .blog-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .blog-content {
          padding: 22px 22px 26px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .blog-badge {
          align-self: flex-start;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: #3b82f6;
          background-color: rgba(37, 99, 235, 0.14);
          border: 1px solid rgba(59, 130, 246, 0.35);
          padding: 4px 12px;
          border-radius: 999px;
          margin-bottom: 14px;
        }
        .blog-meta {
          font-size: 12px;
          color: #94a3b8;
          margin-bottom: 10px;
        }
        .blog-card-title {
          font-size: 17px;
          font-weight: 700;
          color: #ffffff;
          line-height: 1.35;
          margin: 0 0 10px;
        }
        .blog-card-desc {
          font-size: 13.5px;
          color: #94a3b8;
          line-height: 1.6;
          margin: 0 0 22px;
        }
        .blog-read-link {
          margin-top: auto;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          color: #3b82f6;
          text-decoration: none;
          transition: color 0.2s ease, gap 0.2s ease;
        }
        .blog-read-link:hover {
          color: #60a5fa;
          gap: 12px;
        }
        .blog-footer {
          text-align: center;
        }
        .blog-all-btn {
          display: inline-block;
          background-color: #2c7cf6;
          color: #0b111a;
          font-size: 14px;
          font-weight: 600;
          padding: 12px 26px;
          border-radius: 6px;
          text-decoration: none;
          border: none;
          cursor: pointer;
          transition: background-color 0.2s ease, transform 0.2s ease;
        }
        .blog-all-btn:hover {
          background-color: #3b82f6;
          transform: translateY(-2px);
        }
        @media (max-width: 960px) {
          .blog-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 640px) {
          .blog-section {
            padding: 50px 20px;
          }
          .blog-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="blog-inner">
        <div className="blog-header">
          <p className="blog-subtitle">LATEST ARTICLES</p>
          <h2 className="blog-title">My Blog</h2>
        </div>

        <div className="blog-grid">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              className={`blog-card ${post.featured ? "featured" : ""}`}
            >
              <div className="blog-image-wrap">
                <img
                  src={post.image}
                  alt={post.title}
                  className="blog-image"
                />
              </div>
              <div className="blog-content">
                <span className="blog-badge">{post.category}</span>
                <div className="blog-meta">
                  {post.date} &bull; {post.readTime}
                </div>
                <h3 className="blog-card-title">{post.title}</h3>
                <p className="blog-card-desc">{post.description}</p>
                <a href={post.link} className="blog-read-link">
                  READ ARTICLE <span>&rarr;</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="blog-footer">
          <a href="#all-blogs" className="blog-all-btn">
            View All Blogs
          </a>
        </div>
      </div>
    </section>
  );
}

