import "./Categories.css"

interface Types {
    styleSection: string,
    image:  string
}


export function Categories ({styleSection, image}:Types) {
    return (
        <>
        <div className="container">
            <div className="containerPhoto"   style={{ backgroundImage: `url(${image})` }}></div>
            <p className="textHiding">{styleSection}</p>
            <div className="containerPhoto" style={{ backgroundImage: `url(${image})` }}></div>
            <p>{styleSection}</p>
            <div className="containerPhoto" style={{ backgroundImage: `url(${image})` }}></div>
            <p className="textHiding">{styleSection}</p>
            <div className="containerPhoto" style={{ backgroundImage: `url(${image})` }}></div>
        </div>
        </>
    )
}