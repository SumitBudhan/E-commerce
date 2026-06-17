
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { memo } from "react";

function Loading(){
    return(
        <AiOutlineLoading3Quarters size={40} className="font-bold animate-spin text-red-500"/>
    )
}

export default memo(Loading);