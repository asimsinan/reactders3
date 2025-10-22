import Yazi from "./Yazi.jsx";
function Liste({yazilar}) {

    return(
        <>
            <ul>
                {
                    yazilar.map(function (yazi) {
                        return <Yazi key={yazi.id} {...yazi} />
                    }

                    )
                }
            </ul>
        </>
    )

}
export default Liste;