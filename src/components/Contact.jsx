const People = ({img, name, rol}) => {
    return (
        <div>
            <img src={img}></img>
            <p>{name}</p>
            <p>{role}</p>
        </div>
    )
}