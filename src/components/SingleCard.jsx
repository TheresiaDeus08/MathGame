import './SingleCard.css'

export default function SingleCard({ card, handleChoice, flipped, disabled }) {
    const handleClick = () => {
        if (!disabled) {
            handleChoice(card)
        }
    }

    return (
        <div className="card" onClick={handleClick}>
            <div className={flipped ? 'flipped' : ""}>
                <img className='front' src={card.src} alt='card front' />
                <img
                    className='back'
                    src='/IMG_20240618_180024-01.jpeg'
                    alt='card back' />
            </div>
        </div>
    );
}
