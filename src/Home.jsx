import React from "react";
import HomeHead from "./components/HomeHead";
import BottomScroll from "./components/BottomScroll";

function Home() {
  return (
    <div
      style={{ height: "100vh", fontFamily: "Google Sans" }}
      className="bgcolor"
    >
      <HomeHead />
      <BottomScroll />
    </div>
  );
}

export default Home;