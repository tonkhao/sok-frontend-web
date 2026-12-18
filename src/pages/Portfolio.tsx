import styled from 'styled-components'
import GalleryGrid from '../components/gallery/GalleryGrid'
import { GALLERY_IMAGES } from '../components/gallery/galleryImages'

function Portfolio() {
    return (
        <section id="portfolio">
            <h2>Наши работы</h2>
            <p>
                Кликните по миниатюре, чтобы открыть фото на весь экран. Листать
                можно свайпом, стрелками или клавишами ← / →, закрыть — Escape
                или клик по фону. Фото берутся из src/assets/img.
            </p>
            <GalleryWrap>
                <GalleryGrid images={GALLERY_IMAGES} />
            </GalleryWrap>
        </section>
    )
}

export default Portfolio

const GalleryWrap = styled.div`
    margin-top: 16px;
`
