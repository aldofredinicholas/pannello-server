export const SOGLIE = { attenzione: 70, critico: 90 }

export function statoServer(server) {
  return !server.online
    ? "offline"
    : server.cpu >= SOGLIE.critico
    ? "critico"
    : server.cpu >= SOGLIE.attenzione
    ? "attenzione"
    : "ok"
}

export function contaPerStato(servers, stato) {
  return servers.filter(s => statoServer(s) === stato).length
}

export function cpuMedia(servers) {
  const accesi = servers.filter(s => s.online)
  if (accesi.length === 0) return null
  return accesi.reduce((somma, s) => somma + s.cpu, 0) / accesi.length
}

export function piuLento(servers) {
  const accesi = servers.filter(s => s.online)
  if (accesi.length === 0) return null
  return accesi.reduce((lento, s) => (s.latenza > lento.latenza ? s : lento))
}

export function trovaServer(servers, nome) {
  return servers.find(s => s.nome === nome)
}