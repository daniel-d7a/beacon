import { useEffect, useState } from 'react'
import { localStorageDetector } from 'typesafe-i18n/detectors'
import TypesafeI18n, { useI18nContext } from './i18n/i18n-react'
import { detectLocale } from './i18n/i18n-util'
import { loadLocaleAsync } from './i18n/i18n-util.async'

const detectedLocale = detectLocale(localStorageDetector)

function Content() {
  const { LL } = useI18nContext()
  return (
    <div>
      <h1>It's not Eyad Mega Store, it's Beacon</h1>
      <p>{LL.HI({ name: 'User' })}</p>
    </div>
  )
}

function App() {
  const [wasLoaded, setWasLoaded] = useState(false)

  useEffect(() => {
    loadLocaleAsync(detectedLocale).then(() => setWasLoaded(true))
  }, [])

  if (!wasLoaded) return null

  return (
    <TypesafeI18n locale={detectedLocale}>
      <div className="App">
        <Content />
      </div>
    </TypesafeI18n>
  )
}

export default App
