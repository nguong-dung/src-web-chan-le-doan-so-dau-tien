import "./Music.css";

function Music() {
  const videoId = "AJ-1vxaOf28"; 
  const embedUrl = `https://www.youtube.com/embed/${videoId}`; 
  const videoTitle = "NHẠC REMIX TIKTOK TRIỆU VIEW - H2O Remix";

  return (
    <div className="container mt-5 music">
        <h2 className="text-center">Music</h2>
        <div className="">
          <iframe
          title={videoTitle}
          src={embedUrl}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{ width: '100%', aspectRatio: '16/9' }} 
        >
        </iframe>
        </div>
    </div>
  );
}

export default Music;
