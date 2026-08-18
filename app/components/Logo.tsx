export default function Logo({ compact=false }: {compact?: boolean}) {
  return <div className={`logo official-logo ${compact ? "official-logo-compact" : ""}`}>
    <img src="/uia-logo-transparent.png" alt="Uganda Investment Authority" />
  </div>
}
