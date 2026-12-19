import { useEffect, useRef, useState, type ClipboardEvent, type SubmitEvent } from 'react'
import './App.css'

type Attempt = {
  ip: string
  success: boolean
  completedAt: Date
}

type Connection =
  | { status: 'idle' | 'connecting' | 'error'; message: string }
  | { status: 'online'; message: string; startedAt: number }

const CYCLE_MS = 10

function CycleCounter({ startedAt }: { startedAt: number }) {
  const [cycles, setCycles] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCycles(Math.floor((performance.now() - startedAt) / CYCLE_MS))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [startedAt])

  return cycles
}

const idleConnection: Connection = { status: 'idle', message: 'Bağlı değil' }

function isValidIPv4(ip: string) {
  const parts = ip.split('.')
  return parts.length === 4 && parts.every(
    (part) => /^\d{1,3}$/.test(part) && Number(part) <= 255,
  )
}

function App() {
  const [address, setAddress] = useState('')
  const [connection, setConnection] = useState(idleConnection)
  const [attempts, setAttempts] = useState<Attempt[]>([])
  const pending = useRef<number | undefined>(undefined)

  useEffect(() => {
    return () => window.clearTimeout(pending.current)
  }, [])

  const connecting = connection.status === 'connecting'
  const online = connection.status === 'online'

  function updateAddress(value: string) {
    if (/[^0-9.]/.test(value)) return
    setAddress(value)
    setConnection(idleConnection)
  }

  function handlePaste(event: ClipboardEvent<HTMLInputElement>) {
    event.preventDefault()
    const input = event.currentTarget
    const start = input.selectionStart ?? address.length
    const end = input.selectionEnd ?? start
    const pasted = event.clipboardData.getData('text/plain').trim()
    updateAddress(address.slice(0, start) + pasted + address.slice(end))
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (connecting) return
    if (online) {
      setConnection(idleConnection)
      return
    }
    if (!isValidIPv4(address)) return

    setConnection({ status: 'connecting', message: 'Bağlanılıyor…' })
    pending.current = window.setTimeout(() => {
      const success = address === '192.168.1.166'
      const attempt = { ip: address, success, completedAt: new Date() }
      setAttempts((previous) => [attempt, ...previous])

      if (success) {
        setConnection({
          status: 'online',
          message: `PLC çevrimiçi · ${address}`,
          startedAt: performance.now(),
        })
      } else {
        setConnection({
          status: 'error',
          message: `Bağlantı başarısız: ${address} yanıt vermiyor`,
        })
      }
    }, 600)
  }

  return (
    <main>
      <section>
        <h1>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <path d="M10 4v16M15 8v8m3-8v8M6 9h1m-1 4h1" />
          </svg>
          PLC Bağlantısı
        </h1>
        <form onSubmit={handleSubmit}>
          <label htmlFor="ip">PLC IP adresi</label>
          <input
            id="ip"
            value={address}
            disabled={connecting || online}
            onChange={(event) => updateAddress(event.target.value)}
            onPaste={handlePaste}
            placeholder="192.168.1.166"
          />
          <button type="submit" disabled={connecting || !isValidIPv4(address)}>
            {online ? 'Bağlantıyı kes' : 'Bağlan'}
          </button>
        </form>
        <p role="status" className={connection.status}>
          {connection.message}
        </p>
      </section>

      <section>
        <h2>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 5v5h5M3.3 10a9 9 0 1 1 1.5 7M12 7v5l3 2" />
          </svg>
          Son Denemeler
        </h2>
        {attempts.length === 0 ? (
          <p className="empty">Henüz bağlantı denemesi yok</p>
        ) : (
          <ol tabIndex={0} aria-label="Bağlantı denemeleri">
            {attempts.map(({ ip, success, completedAt }) => (
              <li key={completedAt.getTime()}>
                <code>{ip}</code>
                <span className={success ? 'online' : 'error'}>
                  {success ? 'Başarılı' : 'Başarısız'}
                </span>
                <time dateTime={completedAt.toISOString()}>
                  {completedAt.toLocaleTimeString('tr-TR')}
                </time>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section className="monitor">
        <h2>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M2 12h5l3-8 4 16 3-8h5" />
          </svg>
          PLC izleme
          <small>Simüle edilen PLC verileri</small>
        </h2>
        <dl>
          <div>
            <dt>CPU modu</dt>
            <dd>{online ? <strong>RUN</strong> : '—'}</dd>
          </div>
          <div>
            <dt>Çevrim süresi</dt>
            <dd>{online ? `${CYCLE_MS} ms` : '—'}</dd>
          </div>
          <div>
            <dt>Çevrim sayacı</dt>
            <dd>{online ? <CycleCounter startedAt={connection.startedAt} /> : '—'}</dd>
          </div>
        </dl>
      </section>
    </main>
  )
}

export default App


