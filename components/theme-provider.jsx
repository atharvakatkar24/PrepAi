"use client"
import * as React from "react"

const ThemeContext = React.createContext({
  theme: "light",
  setTheme: () => {},
})

export function ThemeProvider({
  children,
  attribute = "class",
  defaultTheme = "dark",
  enableSystem = true,
  storageKey = "theme",
}) {
  const [theme, setTheme] = React.useState(defaultTheme)
  const [isMounted, setIsMounted] = React.useState(false)

  React.useEffect(() => {
    const stored = localStorage.getItem(storageKey)
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
    const resolved = stored || (enableSystem ? systemTheme : defaultTheme)
    setTheme(resolved)
    setIsMounted(true)
  }, [defaultTheme, enableSystem, storageKey])

  React.useEffect(() => {
    if (!isMounted) return

    if (attribute === "class") {
      document.documentElement.classList.remove("light", "dark")
      document.documentElement.classList.add(theme)
    } else {
      document.documentElement.setAttribute(attribute, theme)
    }

    localStorage.setItem(storageKey, theme)
  }, [attribute, isMounted, storageKey, theme])

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return React.useContext(ThemeContext)
}