import { useState } from "react";
import MainContent from "../MainContent/MainContent.jsx";
import TabButton from "../TabButton/TabButton.jsx";
import ServerNumber from "../ServerNumber/ServerNumber.jsx";
import HistoryUser from "../HistoryUser/HistoryUser.jsx";
import Rank from "../Rank/Rank.jsx";
import Music from "../Music/Music.jsx";
import Footer from "../Footer/Footer.jsx";

const PlayerDashboard = () => {

  const [selected, setSelected] = useState("1");
  return (
    <>
      <MainContent />
      <div className="mt-2 text-center">
        <TabButton onSelect={() => setSelected('0')}>Server 1</TabButton>
        <TabButton onSelect={() => setSelected('1')}>Server 2</TabButton>
        <TabButton onSelect={() => setSelected('2')}>Server 3</TabButton>
        <TabButton onSelect={() => setSelected('3')}>Server 4</TabButton>
        <TabButton onSelect={() => setSelected('4')}>Server 5</TabButton>
        <TabButton onSelect={() => setSelected('5')}>Server 6</TabButton>
        <TabButton onSelect={() => setSelected('6')}>Server 7</TabButton>
      </div>

      <ServerNumber server={selected} />
      <HistoryUser />
      <Rank />
      <Music />
      <Footer />
    </>
  );
};

export default PlayerDashboard;
