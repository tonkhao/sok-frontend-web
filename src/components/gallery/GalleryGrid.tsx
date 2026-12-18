import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import styled from 'styled-components'
import type { GalleryImage } from './galleryImages'

interface GalleryGridProps {
    images: GalleryImage[]
}

// Общий брейкпоинт проекта (шапка, PageTransition).
const MOBILE_MAX = 768
// Порог свайпа, после которого листаем лайтбокс.
const SWIPE_THRESHOLD = 80

// Вариант 1: сетка миниатюр + полноэкранный лайтбокс.
function GalleryGrid({ images }: GalleryGridProps) {
    const prefersReducedMotion = useReducedMotion()
    const reduced = prefersReducedMotion ?? false
    const [activeIndex, setActiveIndex] = useState<number | null>(null)

    const close = useCallback(() => setActiveIndex(null), [])

    // Листаем по кругу: из конца — в начало и наоборот.
    const step = useCallback(
        (delta: number) =>
            setActiveIndex((current) => {
                if (current === null) return current
                return (current + delta + images.length) % images.length
            }),
        [images.length],
    )

    const isOpen = activeIndex !== null

    // Escape и стрелки управляют лайтбоксом, а открытый лайтбокс блокирует
    // прокрутку фона — тот же приём, что в мобильном меню шапки.
    useEffect(() => {
        if (!isOpen) return

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') close()
            if (event.key === 'ArrowRight') step(1)
            if (event.key === 'ArrowLeft') step(-1)
        }
        document.addEventListener('keydown', handleKeyDown)

        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'

        return () => {
            document.removeEventListener('keydown', handleKeyDown)
            document.body.style.overflow = previousOverflow
        }
    }, [isOpen, close, step])

    const active = activeIndex === null ? null : images[activeIndex]

    // Лайтбокс рендерим порталом в <body>: так он не попадает в
    // stacking-контекст Stage (isolation: isolate) и не обрезается его
    // overflow — поэтому перекрывает и «липкую» шапку.
    const lightbox = createPortal(
        <AnimatePresence>
            {active && (
                <Backdrop
                    key="lightbox"
                    role="dialog"
                    aria-modal="true"
                    aria-label={active.caption}
                    onClick={close}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduced ? 0 : 0.25 }}
                >
                    <Figure onClick={(event) => event.stopPropagation()}>
                        <AnimatePresence mode="wait">
                            <LightboxImage
                                key={active.src}
                                src={active.src}
                                alt={active.caption}
                                draggable={false}
                                initial={{
                                    opacity: 0,
                                    scale: reduced ? 1 : 0.94,
                                }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: reduced ? 1 : 0.98 }}
                                transition={{
                                    duration: reduced ? 0 : 0.25,
                                    ease: 'easeOut',
                                }}
                                drag={images.length > 1 ? 'x' : false}
                                dragConstraints={{ left: 0, right: 0 }}
                                dragElastic={0.6}
                                onDragEnd={(_, info) => {
                                    if (info.offset.x < -SWIPE_THRESHOLD)
                                        step(1)
                                    else if (info.offset.x > SWIPE_THRESHOLD)
                                        step(-1)
                                }}
                            />
                        </AnimatePresence>
                        <CaptionRow>
                            <Caption>{active.caption}</Caption>
                            <Counter>
                                {(activeIndex ?? 0) + 1} / {images.length}
                            </Counter>
                        </CaptionRow>
                    </Figure>

                    {images.length > 1 && (
                        <>
                            <Arrow
                                type="button"
                                aria-label="Предыдущая работа"
                                $side="left"
                                onClick={(event) => {
                                    event.stopPropagation()
                                    step(-1)
                                }}
                            >
                                ←
                            </Arrow>
                            <Arrow
                                type="button"
                                aria-label="Следующая работа"
                                $side="right"
                                onClick={(event) => {
                                    event.stopPropagation()
                                    step(1)
                                }}
                            >
                                →
                            </Arrow>
                        </>
                    )}

                    <CloseButton
                        type="button"
                        aria-label="Закрыть лайтбокс"
                        onClick={close}
                    >
                        ✕
                    </CloseButton>
                </Backdrop>
            )}
        </AnimatePresence>,
        document.body,
    )

    return (
        <>
            <Grid>
                {images.map((image, index) => (
                    <Tile
                        key={image.src}
                        type="button"
                        aria-label={`Открыть работу: ${image.caption}`}
                        onClick={() => setActiveIndex(index)}
                        initial={reduced ? false : { opacity: 0, y: 24 }}
                        whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{
                            duration: reduced ? 0 : 0.4,
                            ease: 'easeOut',
                            delay: reduced ? 0 : (index % 4) * 0.06,
                        }}
                    >
                        <TileImage
                            src={image.src}
                            alt={image.caption}
                            loading="lazy"
                            decoding="async"
                        />
                    </Tile>
                ))}
            </Grid>
            {lightbox}
        </>
    )
}

export default GalleryGrid

const Grid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 12px;
`

const Tile = styled(motion.button)`
    position: relative;
    display: block;
    padding: 0;
    border: 1px solid ${({ theme }) => theme.colors.line};
    border-radius: 12px;
    overflow: hidden;
    background: ${({ theme }) => theme.colors.surface};
    cursor: pointer;
    transition: border-color 0.15s ease;

    &:hover {
        border-color: ${({ theme }) => theme.colors.accent};
    }

    &:focus-visible {
        outline: 2px solid ${({ theme }) => theme.colors.accent};
        outline-offset: 2px;
    }
`

const TileImage = styled.img`
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    transition: transform 0.3s ease;

    ${Tile}:hover & {
        transform: scale(1.05);
    }
`

const Backdrop = styled(motion.div)`
    position: fixed;
    inset: 0;
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 5vh 4vw;
    background: rgba(14, 14, 13, 0.86);
    backdrop-filter: blur(6px);
`

const Figure = styled.figure`
    display: grid;
    justify-items: center;
    gap: 12px;
    margin: 0;
`

const LightboxImage = styled(motion.img)`
    display: block;
    width: auto;
    height: auto;
    max-width: min(1100px, 92vw);
    max-height: 74vh;
    border-radius: 16px;
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);
    cursor: grab;

    &:active {
        cursor: grabbing;
    }
`

const CaptionRow = styled.figcaption`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 16px;
    width: 100%;
    color: ${({ theme }) => theme.colors.paper};
`

const Caption = styled.span`
    font-size: 15px;
`

const Counter = styled.span`
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 13px;
    letter-spacing: 0.08em;
    color: rgba(244, 242, 238, 0.7);
`

const Arrow = styled.button<{ $side: 'left' | 'right' }>`
    position: absolute;
    top: 50%;
    ${({ $side }) => ($side === 'left' ? 'left: 16px;' : 'right: 16px;')}
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    transform: translateY(-50%);
    border: 1px solid rgba(244, 242, 238, 0.3);
    border-radius: 50%;
    background: rgba(21, 21, 20, 0.5);
    color: ${({ theme }) => theme.colors.paper};
    font-size: 20px;
    line-height: 1;
    cursor: pointer;
    transition:
        border-color 0.15s ease,
        background 0.15s ease;

    &:hover {
        border-color: ${({ theme }) => theme.colors.accent};
        background: ${({ theme }) => theme.colors.accent};
    }

    @media (max-width: ${MOBILE_MAX}px) {
        display: none;
    }
`

const CloseButton = styled.button`
    position: absolute;
    top: 16px;
    right: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border: 1px solid rgba(244, 242, 238, 0.3);
    border-radius: 50%;
    background: rgba(21, 21, 20, 0.5);
    color: ${({ theme }) => theme.colors.paper};
    font-size: 18px;
    line-height: 1;
    cursor: pointer;
    transition:
        border-color 0.15s ease,
        background 0.15s ease;

    &:hover {
        border-color: ${({ theme }) => theme.colors.accent};
        background: ${({ theme }) => theme.colors.accent};
    }
`
