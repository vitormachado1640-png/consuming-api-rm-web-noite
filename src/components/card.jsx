import s from './card.module.css'

export const Card = ({ imagem, nome, especie }) => {
    return (
        <>
            <img src={imagem} alt={nome} />
            <h2>{nome}</h2>
            <h3>{especie}</h3>
        </>
    )
}