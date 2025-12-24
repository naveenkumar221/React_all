export default function Header() {
  return (
    <div style={{
      backgroundColor: "#2c3e50",
      color: "white",
      padding: "10px",
      textAlign: "center",
      margin:"2%"
    }}>
      <h2>This is the Header Content</h2>
    </div>
  );
}


export function Content() {
  return (
    <div style={{
      display: "flex",
      height: "300px"
    }}>

      <div style={{
        flex: 1,
        backgroundColor: "yellow",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        margin:"1%"
      }}>
        <h2>Left Content</h2>
        <p>It is the left section</p>
      </div>

      <div style={{
        flex: 1,
        backgroundColor: "red",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        margin:"1%"
      }}>
        <h2>Middle Content</h2>
        <p>It is the middle section</p>
      </div>

      <div style={{
        flex: 1,
        backgroundColor: "green",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        margin:"1%"
      }}>
        <h2>Right Content</h2>
        <p>It is the right section</p>
      </div>

    </div>
  );
}


export function Footer() {
  return (
    <div style={{
      backgroundColor: "#2c3e50",
      color: "white",
      padding: "10px",
      textAlign: "center",
      margin:"2%"
    }}>
      <h4>© 2025 My Website Footer</h4>
    </div>
  );
}
