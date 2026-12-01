export default function BankView() {
  return (
    <section id={"bank-view"} className={"tool-view"} hidden>
      <div className={"tool-heading"}>
        <div>
          <p className="eyebrow">FINANCES</p>
          <h1>Wallet & Bank</h1>
          <p className="page-description">
            A clear view of your credits, accounts, and transactions.
          </p>
        </div>
        <a className={"button small"} href={"#mission"}>
          {"GM mission display"}
        </a>
      </div>
      <p id={"bank-status"} role={"status"}></p>
      <div id={"bank-content"}></div>
    </section>
  );
}
