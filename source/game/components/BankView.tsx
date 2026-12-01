export default function BankView() {
  return (
    <section id={"bank-view"} className={"tool-view"} hidden>
      <div className={"tool-heading"}>
        <h1>{"Wallet & Bank"}</h1>
        <a className={"button small"} href={"#mission"}>
          {"GM mission display"}
        </a>
      </div>
      <p id={"bank-status"} role={"status"}></p>
      <div id={"bank-content"}></div>
    </section>
  );
}
