// Тестовые фото для галереи портфолио: Vite жадно импортирует все *.jpg из
// src/assets/img и отдаёт их как URL (тот же приём, что в PageTransition).
export interface GalleryImage {
    /** URL ассета, который отдаёт Vite. */
    src: string
    /** Подпись для alt и подписи под работой. Замените на реальные названия. */
    caption: string
}

const galleryModules = import.meta.glob('../../assets/img/*.jpg', {
    eager: true,
    import: 'default',
}) as Record<string, string>

// Сортируем по пути: порядок стабилен между сборками.
export const GALLERY_IMAGES: GalleryImage[] = Object.entries(galleryModules)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([, src], index) => ({
        src,
        caption: `Работа С.О.К. №${index + 1}`,
    }))
