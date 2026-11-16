const testi = {
  ok: "OK",
  attenzione: "Attenzione",
  critico: "Critico",
  offline: "Offline"
}

function BadgeStato({ stato }) {
  return <span className={"badge badge-" + stato}>{testi[stato]}</span>
}

export default BadgeStato