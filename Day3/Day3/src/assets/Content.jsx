function Content(){
    return  <div style={{ display: "flex", padding: "20px" }}>

      <div style={{ flex: 1, background: "#f2f2f2", padding: "10px" }}>
        <h3>Left Content</h3>
        <p>This is the left section.</p>
      </div>

      <div style={{ flex: 1, background: "#ddd", padding: "10px" }}>
        <h3>Center Content</h3>
        <p>This is the center section.</p>
      </div>

      <div style={{ flex: 1, background: "#f2f2f2", padding: "10px" }}>
        <h3>Right Content</h3>
        <p>This is the right section.</p>
      </div>

    </div>
}

export default Content