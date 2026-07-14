import { createContext, useContext, useState } from 'react'

const CanvasContext = createContext()

export function CanvasProvider({ children }) {
  const [canvases, setCanvases] = useState([
    {
      id: Date.now(),
      name: 'Canvas 1',
      screenshot: null,
      preview: null,
      result: null,
      analyzing: false
    },
  ])
  const [activeCanvas, setActiveCanvas] = useState(0)

  const addCanvas = (canvas) => {
    setCanvases((prev) => [...prev, { id: Date.now(), ...canvas }])
  }

  const closeCanvas = (id) => {
    const removedIndex = canvases.findIndex((canvas) => canvas.id === id)

    setCanvases((prev) => {
      const remaining = prev.filter((canvas) => canvas.id !== id)
      return remaining.map((canvas, index) => ({
        ...canvas,
        name: `Canvas ${index + 1}`,
      }))
    })

    setActiveCanvas((currentActive) => {
      const remainingCount = canvases.length - 1
      if (remainingCount <= 0) return 0
      if (removedIndex === -1) return Math.min(currentActive, remainingCount - 1)
      if (currentActive > removedIndex) return currentActive - 1
      if (currentActive >= remainingCount) return remainingCount - 1
      return currentActive
    })
  }

  const updateCanvas = (id, updates) => {
    setCanvases((prev) =>
      prev.map((canvas) => (canvas.id === id ? { ...canvas, ...updates } : canvas)),
    )
  }

  return (
    <CanvasContext.Provider
      value={{
        canvases,
        activeCanvas,
        setActiveCanvas,
        addCanvas,
        closeCanvas,
        updateCanvas,
      }}
    >
      {children}
    </CanvasContext.Provider>
  )
}

export function useCanvas() {
  return useContext(CanvasContext)
}

