import { createContext, useContext, useState, useEffect } from 'react'

const ConfigContext = createContext({})

export const useConfig = () => {
  const context = useContext(ConfigContext)
  if (!context) {
    throw new Error('useConfig must be used within ConfigProvider')
  }
  return context
}

// Динамически загружаем конфигурацию варианта
const loadVariantConfig = async () => {
  try {
    // Сначала пытаемся загрузить текущий вариант из localStorage
    // Проект «Конференции.РФ» — всегда вариант 2
    const module = await import('../variants/variant2.js')
    return module.default
  } catch (error) {
    console.error('Error loading variant config:', error)
    // Загружаем универсальный вариант по умолчанию
    const module = await import('../variants/universal.js')
    return module.default
  }
}

export const ConfigProvider = ({ children }) => {
  const [config, setConfig] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadVariantConfig().then(cfg => {
      setConfig(cfg)
      setLoading(false)
    })
  }, [])

  const switchVariant = async (variantName) => {
    setLoading(true)
    localStorage.setItem('currentVariant', variantName)
    const module = await import(`../variants/${variantName}.js`)
    setConfig(module.default)
    setLoading(false)
    // Перезагружаем страницу для применения новой конфигурации
    window.location.reload()
  }

  if (loading) {
    return (
      <div className="min-h-screen page-bg flex flex-col items-center justify-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-100">
          <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary-200 border-t-primary-600"></div>
        </div>
        <p className="text-sm font-medium text-slate-500">Загрузка…</p>
      </div>
    )
  }

  return (
    <ConfigContext.Provider value={{ config, switchVariant }}>
      {children}
    </ConfigContext.Provider>
  )
}
