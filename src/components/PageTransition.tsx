import type { ReactNode } from 'react'
import { useLocation } from 'react-router'
import {
    AnimatePresence,
    motion,
    useReducedMotion,
    type Variants,
} from 'motion/react'
import styled from 'styled-components'

interface PageTransitionProps {
    children: ReactNode
}

// Тестовые слайды для параллакса: Vite жадно импортирует фото из
// src/assets/img и отдаёт их как URL. Браузер скачивает только те картинки,
// что реально попали в разметку, — остальные остаются просто ссылками.
const slideModules = import.meta.glob('../assets/img/*.jpg', {
    eager: true,
    import: 'default',
}) as Record<string, string>

const SLIDE_IMAGES: string[] = Object.entries(slideModules)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([, url]) => url)

// Амплитуда сдвига слоёв: чем «глубже» слой, тем сильнее он двигается,
// так при смене экранов возникает ощущение параллакса.
const BACK_DISTANCE = 96
const CONTENT_DISTANCE = 20

// Брейкпоинт колонок: ниже него фото переносится под текст.
const MOBILE_MAX = 768

const sceneVariants = (reduced: boolean): Variants => ({
    initial: {},
    animate: { transition: { duration: reduced ? 0 : 0.5 } },
    exit: { transition: { duration: reduced ? 0 : 0.32 } },
})

const layerVariants = (reduced: boolean, distance: number): Variants => ({
    initial: { opacity: 0, x: distance, y: -distance * 0.5, scale: 1.05 },
    animate: {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        transition: { duration: reduced ? 0 : 0.55, ease: 'easeOut' },
    },
    exit: {
        opacity: 0,
        x: -distance,
        y: distance * 0.5,
        scale: 0.98,
        transition: { duration: reduced ? 0 : 0.32, ease: 'easeIn' },
    },
})

const contentVariants = (reduced: boolean): Variants => ({
    initial: { opacity: 0, y: reduced ? 0 : CONTENT_DISTANCE },
    animate: {
        opacity: 1,
        y: 0,
        transition: { duration: reduced ? 0 : 0.4, ease: 'easeOut' },
    },
    exit: {
        opacity: 0,
        y: reduced ? 0 : -CONTENT_DISTANCE,
        transition: { duration: reduced ? 0 : 0.25, ease: 'easeIn' },
    },
})

// Стабильно подбираем фото под маршрут: у каждой страницы свой фон,
// но при возврате на неё картинка та же, без «дрожания» слоя.
const pickSlide = (pathname: string): string => {
    if (SLIDE_IMAGES.length === 0) {
        return ''
    }

    let hash = 0
    for (let index = 0; index < pathname.length; index += 1) {
        hash = (hash * 31 + pathname.charCodeAt(index)) >>> 0
    }

    return SLIDE_IMAGES[hash % SLIDE_IMAGES.length]
}

function PageTransition({ children }: PageTransitionProps) {
    const { pathname } = useLocation()
    const prefersReducedMotion = useReducedMotion()
    const reduced = prefersReducedMotion ?? false
    const slide = pickSlide(pathname)

    return (
        <Stage>
            <AnimatePresence mode="wait" initial={false}>
                <Scene
                    key={pathname}
                    variants={sceneVariants(reduced)}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                >
                    {/* Временные подкладки вместо будущей графики: замените на
                        <img>/фон, сохранив variants для параллакса.
                        (Сделано: слои рендерят реальные фото из src/assets/img.) */}
                    <LayerBack
                        aria-hidden
                        alt=""
                        decoding="async"
                        src={slide}
                        variants={layerVariants(reduced, BACK_DISTANCE)}
                    />
                    <Content variants={contentVariants(reduced)}>
                        {children}
                    </Content>
                </Scene>
            </AnimatePresence>
        </Stage>
    )
}

export default PageTransition

const Stage = styled.div`
    position: relative;
    isolation: isolate;
    min-height: 50vh;
    overflow: hidden;
`

const Scene = styled(motion.div)`
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: stretch;
    gap: 32px;
    min-height: 50vh;

    @media (max-width: ${MOBILE_MAX}px) {
        grid-template-columns: minmax(0, 1fr);
    }
`

const Content = styled(motion.div)`
    position: relative;
    grid-column: 1;
    grid-row: 1;
    z-index: 1;
    display: grid;
    align-content: start;
    gap: 32px;
`

// Фото занимает правую колонку и не пересекается с текстом.
// object-fit: cover растягивает его на всю ячейку, а параллакс при смене
// страниц задаётся теми же variants, что и раньше.
const LayerBack = styled(motion.img)`
    grid-column: 2;
    grid-row: 1;
    z-index: 0;
    display: block;
    width: 100%;
    height: 100%;
    min-height: clamp(260px, 40vh, 460px);
    object-fit: cover;
    border-radius: 24px;
    box-shadow: ${({ theme }) => theme.colors.shadow};
    pointer-events: none;
    user-select: none;

    @media (max-width: ${MOBILE_MAX}px) {
        grid-column: 1;
        grid-row: 2;
        height: auto;
        min-height: 0;
        aspect-ratio: 16 / 9;
    }
`
