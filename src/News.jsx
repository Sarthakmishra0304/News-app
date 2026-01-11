export default function News(props) {
  const article = props.articles;

  return (
    <div className="news">
      <div className="news-img">
        {article.urlToImage ? (
          <img src={article.urlToImage} alt="news" />
        ) : (
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvHdRZDerGbZ57-ps_PwHdfI90X4p1sr8I4w&s"
            alt="fallback"
          />
        )}
      </div>

      <h3>{article.title}</h3>

      <p>
        {article.description
          ? article.description.substring(0, 100) + "..."
          : "No description available"}
        {" "}
        <a href={article.url} target="_blank" rel="noreferrer">
          Read More
        </a>
      </p>

      <div className="source">
        <p>Author: {article.author || "Unknown"}</p>
        <p>{article.source?.name || "Unknown Source"}</p>
      </div>
    </div>
  );
}
