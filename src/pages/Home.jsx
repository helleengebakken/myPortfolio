import "./Home.css";

export default function Home() {
  return (
    <main class="homeBody">
      <div className="homePicture">
        <img className="picture" src="./src/assets/flowerTable.HEIC" />
      </div>

      <div className="homeText">
        <h1 style={{ fontSize: "80px" }}>My Portfolio</h1>
        <p>
          <i>Learning, building, and improving</i>
        </p>
      </div>
    </main>
  );
}
