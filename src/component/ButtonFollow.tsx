//INI PAKE STATE!!
import {useState} from "react";

const ButtonFollow = () => {
    const [isFollow, setFollow] = useState<boolean>(false);

    return (
        <button onClick = {() => setFollow(!isFollow)}>
            {isFollow == true ? "Following" : "Follow"}
        </button>
    )
}

export default ButtonFollow;