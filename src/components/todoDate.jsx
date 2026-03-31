import { useEffect, useState } from "react";

export const TodoDate=()=>{
    const [datetime,setdatetime] = useState("") ;

    useEffect(()=>{
        const interval = setInterval(()=>{
            const now = new Date() ;
            const formatedDate = now.toLocaleDateString() ;
            const formatedTime = now.toLocaleTimeString() ;
            setdatetime(`${formatedDate}-${formatedTime}`) ;
        },1000) ;

        return ()=>clearInterval(interval) ;
    },[]) ;
    return (
        <h2 className='date-time'>{datetime}</h2>

    );
}