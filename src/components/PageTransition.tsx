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

// Амплитуда сдвига слоёв: чем «глубже» слой, тем сильнее он двигается,
// так при смене экранов возникает ощущение параллакса.
const BACK_DISTANCE = 96
const MID_DISTANCE = 52
const CONTENT_DISTANCE = 20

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

function PageTransition({ children }: PageTransitionProps) {
    const { pathname } = useLocation()
    const prefersReducedMotion = useReducedMotion()
    const reduced = prefersReducedMotion ?? false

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
                        <img>/фон, сохранив variants для параллакса. */}
                    <LayerBack
                        aria-hidden
                        variants={layerVariants(reduced, BACK_DISTANCE)}
                    />
                    <LayerMid
                        aria-hidden
                        variants={layerVariants(reduced, MID_DISTANCE)}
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
    gap: 32px;
    min-height: 50vh;
`

const Content = styled(motion.div)`
    position: relative;
    z-index: 1;
    display: grid;
    gap: 32px;
`

const LayerBack = styled(motion.div)`
    position: absolute;
    top: -6%;
    right: -8%;
    z-index: 0;
    width: clamp(240px, 42vw, 520px);
    aspect-ratio: 16 / 10;
    border: 1px solid ${({ theme }) => theme.colors.line};
    border-radius: 28px;
    background-color: ${({ theme }) => theme.colors.surface};
    background-image: repeating-linear-gradient(
        135deg,
        ${({ theme }) => theme.colors.line} 0 1px,
        transparent 1px 18px
    );
    pointer-events: none;
`

const LayerMid = styled(motion.div)`
    position: absolute;
    bottom: -8%;
    left: -6%;
    z-index: 0;
    width: clamp(160px, 28vw, 300px);
    aspect-ratio: 4 / 3;
    border: 1.5px dashed ${({ theme }) => theme.colors.accentBorder};
    border-radius: 24px;
    background: ${({ theme }) => theme.colors.accentSoft};
    pointer-events: none;
`
