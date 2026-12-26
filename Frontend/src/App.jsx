import { Route, Routes } from "react-router-dom";

import HomePage from "./pages/homePage";
import TeamsPage from "./pages/teamsPage";
import TeamDetailsPage from "./pages/teamDetailsPage";
import GamesPage from "./pages/gamesPage";
import GameDetailsPage from "./pages/gameDetailsPage";
import Navbar from "./components/navbar";

function App(){
  return(
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/teams" element={<TeamsPage/>}/>
        <Route path="/teams/:teamId" element={<TeamDetailsPage/>}/>
        <Route path="/games" element={<GamesPage/>}/>
        <Route path="/games/:gameId" element={<GameDetailsPage/>}/>
      </Routes>
    </>
  );
}


export default App;