interface Window {
  carouselStudio?: {
    getMode: () => Promise<{ mode: string; version: string }>
    openExternal: (url: string) => Promise<void>
  }
}

declare module '*.css'
