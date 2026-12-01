import RulebookView from "./RulebookView";
import PlayerHud from "./PlayerHud";
import BankView from "./BankView";
import ContractsView from "./ContractsView";
import MissionView from "./MissionView";
import CompendiumView from "./CompendiumView";
import ShopView from "./ShopView";
import DiceView from "./DiceView";
import ShipyardView from "./ShipyardView";
import CharactersView from "./CharactersView";
import AtlasView from "./AtlasView";
export default function MainContent() {
  return (
    <main id={"main-content"} className={"shell"} tabIndex={-1}>
      {"\n    "}
      <RulebookView />
      {"\n\n    "}
      <PlayerHud />
      {"\n\n    "}
      <BankView />
      {"\n"}
      <ContractsView />
      {"\n"}
      <MissionView />
      {"\n    "}
      <CompendiumView />
      {"\n\n    "}
      <ShopView />
      {"\n    "}
      <DiceView />
      {"\n\n    "}
      <ShipyardView />
      {"\n    "}
      <CharactersView />
      {"\n"}
      <AtlasView />
      {"\n  "}
    </main>
  );
}
