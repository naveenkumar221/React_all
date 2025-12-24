function Content() {
  return (
    <div>
      <h3>Poster Image</h3>
      <img
        src="https://images.pexels.com/photos/799443/pexels-photo-799443.jpeg"
        alt="Poster"
        width="300"
      />

      <h3>Music</h3>
      <audio controls>
        <source src="/music.mp3" type="audio/mpeg" />
      </audio>

      <h3>Movie Clip</h3>
      <video width="400" controls>
        <source src="/movie.mp4" type="video/mp4" />
      </video>

      <h3>YouTube Video</h3>
      <iframe
        width="560"
        height="315"
        src="https://www.youtube.com/embed/2cF8x6Mhgj4"
        title="YouTube video"
        allowFullScreen
      ></iframe>
    </div>
  );
}

export default Content;
