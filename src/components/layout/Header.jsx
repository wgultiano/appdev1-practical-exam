import { GAME_NAME, CREATOR } from "../../constants/gameItems";

function Header() {
  return (
    <header>
      <h1>Hunter x Hunter</h1>
      <p>{GAME_NAME}</p>
      <p>Created by {CREATOR}</p>
    </header>
  );
}

export default Header;