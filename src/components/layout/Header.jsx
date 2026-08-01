import "./Header.css"
import { GAME_NAME, CREATOR } from "../../constants/gameItems"

function getGreeting() {
  return "Welcome to Greed Island!"
}

function Header() {
  const firstName = "Yoshihiro";
  const lastName = "Togashi";

  const episodes = 148;
  const bonusEpisodes = 2;

  const isHunter = true;

  return (
    <header className="header">
      <h1 className="highlight">Hunter x Hunter</h1>

      <p>{GAME_NAME}</p>

      <p>{`${firstName} ${lastName}`}</p>

      <p>{getGreeting()}</p>

      <p>Total Episodes: {episodes + bonusEpisodes}</p>

      <p>{isHunter ? "Licensed Hunter" : "Not a Hunter"}</p>

      <p>Created by {CREATOR}</p>
    </header>
  );
}

export default Header;