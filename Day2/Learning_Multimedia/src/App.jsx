function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Learning Multimedia</h1>

      <h3>Image</h3>
      <img
        src="https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg"
        alt="Nature"
        width="300"
      />

      <h3>Audio</h3>
      <audio controls>
        <source src="sample-audio.mp3" type="audio/mpeg" />
      </audio>

      <h3>Video</h3>
      <video width="400" controls>
        <source src="sample-video.mp4" type="video/mp4" />
      </video>

      <h3>Google Map</h3>
      <iframe
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.499081476364!2d78.3906518!3d17.490262!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9156f7afb389%3A0xdf398d9fcd887e85!2sLuLu%20Mall%20Hyderabad!5e0!3m2!1sen!2sin!4v1733720000000"
  width="100%"
  height="300"
  style={{ border: 0 }}
  allowFullScreen=""
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
  title="LuLu Mall Map"
></iframe>
    </div>
  );
}

export default App;
