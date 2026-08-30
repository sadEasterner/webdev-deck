import { useState, useEffect } from 'react'
import Home from './pages/Home'
import DeckViewer from './components/DeckViewer'
import PasskeyGate from './components/PasskeyGate'
import PlaygroundHub from './pages/PlaygroundHub'
import GitPlayground from './pages/GitPlayground'
import { getDeckByPath } from './decks'
import { isUnlocked } from './auth'

function getPath() {
  return window.location.pathname
}

function GatedDeck({ deck }) {
  const [unlocked, setUnlocked] = useState(() => isUnlocked(deck.id))

  if (!unlocked) {
    return (
      <PasskeyGate
        deckId={deck.id}
        onUnlocked={() => setUnlocked(true)}
      />
    )
  }

  return <DeckViewer slides={deck.slides} />
}

export default function App() {
  const [path, setPath] = useState(getPath)

  useEffect(() => {
    const onPop = () => setPath(getPath())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  if (path === '/playground/git') {
    return <GitPlayground />
  }

  if (path === '/playground') {
    return <PlaygroundHub />
  }

  const deck = getDeckByPath(path)

  if (!deck) {
    return <Home />
  }

  return <GatedDeck key={deck.id} deck={deck} />
}
