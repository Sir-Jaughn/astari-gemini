import Masthead from "./Masthead";
import Filters from "./Filters";
import AtlasWorkspace from "./AtlasWorkspace";
import Keybox from "./Keybox";
import Voidbox from "./Voidbox";
export default function Main() {
  return (
    <main className={"layout"}>
      <Masthead />
      <Filters />
      <AtlasWorkspace />
      <Keybox />
      <Voidbox />
    </main>
  );
}
